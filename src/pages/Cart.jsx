import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { getImageUrl } from "../utils/media";

const styles = {
  page: {
    padding: "32px 24px 48px",
  },
  heading: {
    textAlign: "center",
    marginBottom: "24px",
  },
  empty: {
    textAlign: "center",
    color: "#4c5a78",
  },
  list: {
    maxWidth: "780px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "18px",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.08)",
  },
  image: {
    width: "110px",
    height: "110px",
    objectFit: "cover",
    borderRadius: "12px",
  },
  details: {
    flex: 1,
  },
  name: {
    margin: "0 0 8px",
    color: "#2f3b52",
  },
  text: {
    margin: "4px 0",
    color: "#4c5a78",
  },
  summary: {
    maxWidth: "780px",
    margin: "24px auto 0",
    padding: "20px",
    borderRadius: "16px",
    backgroundColor: "#eef4ff",
    textAlign: "right",
  },
  total: {
    margin: "0 0 16px",
    fontSize: "24px",
    color: "#1f2d3d",
  },
  button: {
    border: "none",
    borderRadius: "999px",
    backgroundColor: "#2874f0",
    color: "#ffffff",
    padding: "12px 20px",
    cursor: "pointer",
    fontWeight: "600",
  },
  error: {
    textAlign: "center",
    color: "red",
    marginBottom: "20px",
  },
  qtyBtn: {
    border: "1px solid #ccc",
    backgroundColor: "#f9f9f9",
    color: "#333",
    padding: "4px 8px",
    cursor: "pointer",
    borderRadius: "4px",
  },
};

const Cart = () => {
  const { user } = useContext(AuthContext);
  const { cart, loading, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const totalPrice = cart.reduce((total, item) => {
    const price = item.product?.price || 0;
    return total + price * item.quantity;
  }, 0);

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateQuantity(productId, newQuantity);
    } catch (err) {
      setError("Failed to update quantity");
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
    } catch (err) {
      setError("Failed to remove item");
    }
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Cart</h2>

      {error && <p style={styles.error}>{error}</p>}

      {loading ? (
        <p style={styles.empty}>Loading cart...</p>
      ) : cart.length === 0 ? (
        <p style={styles.empty}>Your cart is empty.</p>
      ) : (
        <>
          <div style={styles.list}>
            {cart.map((item) => (
              <div key={item.product._id} style={styles.card}>
                <img
                  src={getImageUrl(item.product?.image)}
                  alt={item.product?.name}
                  style={styles.image}
                />

                <div style={styles.details}>
                  <h3 style={styles.name}>{item.product?.name}</h3>
                  <p style={styles.text}>Price: Rs. {item.product?.price || 0}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px" }}>
                    <button
                      onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      style={styles.qtyBtn}
                    >
                      -
                    </button>
                    <span>Quantity: {item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                      style={styles.qtyBtn}
                    >
                      +
                    </button>
                    <button
                      onClick={() => handleRemove(item.product._id)}
                      style={{ ...styles.qtyBtn, backgroundColor: "#ff4444", color: "#fff" }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.summary}>
            <h3 style={styles.total}>Total: Rs. {totalPrice}</h3>
            <button type="button" style={styles.button} onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;