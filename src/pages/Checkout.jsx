import { useContext, useEffect, useState } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext.jsx";

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const shippingAddress = {
    address: "Test Address",
    city: "Kerala",
    postalCode: "689101",
    country: "India",
  };

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await API.get("/cart", {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        setCartItems(data?.items || []);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || "Unable to load cart");
      } finally {
        setLoading(false);
      }
    };

    if (user?.token) {
      fetchCart();
    }
  }, [user]);

  const totalPrice = cartItems.reduce((total, item) => {
    const price = item.product?.price || item.price || 0;
    return total + price * item.quantity;
  }, 0);

  const handlePayment = async () => {
    if (!window.Razorpay) {
      setError("Razorpay checkout script is not loaded");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty");
      return;
    }

    try {
      setPaying(true);
      setError("");

      const authHeaders = {
        Authorization: `Bearer ${user.token}`,
      };

      const [{ data: config }, { data: razorpayOrder }] = await Promise.all([
        API.get("/orders/razorpay-config", { headers: authHeaders }),
        API.post(
          "/orders/create-razorpay-order",
          { amount: totalPrice },
          { headers: authHeaders }
        ),
      ]);

      const options = {
        key: config.key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "EasyShope",
        description: "Order Payment",
        order_id: razorpayOrder.id,
        handler: async function (response) {
          try {
            await API.post(
              "/orders",
              {
                orderItems: cartItems.map((item) => ({
                  product: item.product._id,
                  quantity: item.quantity,
                })),
                shippingAddress,
                totalPrice,
                paymentResult: {
                  id: response.razorpay_payment_id,
                  status: "paid",
                  update_time: new Date().toISOString(),
                  email_address: user.email,
                },
              },
              {
                headers: authHeaders,
              }
            );

            alert("Payment successful and order placed");
          } catch (saveError) {
            setError(saveError.response?.data?.message || "Order saving failed");
          }
        },
        modal: {
          ondismiss: function () {
            setError("Payment cancelled");
          },
        },
        theme: {
          color: "#2874f0",
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (paymentError) {
      setError(paymentError.response?.data?.message || "Payment initiation failed");
    } finally {
      setPaying(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Loading cart...</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.product?._id} style={{ marginBottom: "12px" }}>
              <h4>{item.product?.name}</h4>
              <p>
                Qty: {item.quantity} x Rs. {item.product?.price || 0}
              </p>
            </div>
          ))}
          <h3>Total: Rs. {totalPrice}</h3>
          <button onClick={handlePayment} disabled={paying || cartItems.length === 0}>
            {paying ? "Processing..." : "Pay Now"}
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
