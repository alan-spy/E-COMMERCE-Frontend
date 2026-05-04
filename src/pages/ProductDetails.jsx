import { useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext.jsx";
import { getImageUrl } from "../utils/media";

const ProductDetails = ({ product }) => {
  const { user } = useContext(AuthContext);

  const addToCart = async () => {
    await API.post(
      "/cart/add",
      { productId: product._id, quantity: 1 },
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    alert("Added to cart");
  };

  return (
    <div>
      <img
        src={getImageUrl(product.image)}
        alt={product.name}
        style={{ width: "300px", height: "300px", objectFit: "cover" }}
      />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>₹{product.price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductDetails;
