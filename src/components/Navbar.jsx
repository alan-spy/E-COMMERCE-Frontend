import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const logoutHandler = () => {
    logout();
    navigate("/login"); // redirect after logout
  };

  return (
    <nav style={styles.nav}>
      {/*  logo */}
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        EasyShope
      </h2>

      {/*  links */}
      <div style={styles.links}>
        <Link to="/">Home</Link>

        {user ? (
          <>
            <Link to="/cart" style={styles.cartLink}>
              Cart {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
            </Link>
            <button onClick={logoutHandler}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

//  Simple styling
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#2874f0",
    color: "#fff",
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  cartLink: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  cartBadge: {
    background: "#ff4444",
    color: "#fff",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    fontWeight: "bold",
    minWidth: "18px",
    textAlign: "center",
  },
};