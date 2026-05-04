import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { getImageUrl } from "../utils/media";

const Home = () => {
  const { user } = useContext(AuthContext);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [addingProductId, setAddingProductId] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await API.get("/products");
        setProducts(data);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || "Unable to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setAddingProductId(productId);
      setMessage("");

      await addToCart(productId);

      setMessage("Product added to cart");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add product to cart");
    } finally {
      setAddingProductId(null);
    }
  };

  return (
    <div className="home-page">
      <section className="hero-banner">
        <div className="hero-copy">
          <span className="eyebrow">Welcome to EasyShope</span>
          <h1>Shop premium gadgets with fast checkout</h1>
          <p>Browse curated products, save them to your cart, and complete secure payments instantly.</p>
          <button className="primary-btn" onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}>
            Browse products
          </button>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-glow" />
          <div className="hero-card">
            <p>Exclusive</p>
            <h2>Smart devices</h2>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="section-header">
          <h2>Products</h2>
          <p>Grab the latest electronics from our catalogue.</p>
        </div>

        {error && <p className="page-error">{error}</p>}
        {message && <p className="page-message">{message}</p>}

        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <article key={product._id} className="product-card">
                <div className="product-image-wrap">
                  <img
                    src={getImageUrl(product.image)}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "https://via.placeholder.com/360x260?text=Product+image";
                    }}
                  />
                </div>
                <div className="product-body">
                  <h3>{product.name}</h3>
                  <p className="product-price">Rs. {product.price}</p>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => handleAddToCart(product._id)}
                    disabled={addingProductId === product._id}
                  >
                    {addingProductId === product._id ? "Adding..." : "Add to Cart"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
