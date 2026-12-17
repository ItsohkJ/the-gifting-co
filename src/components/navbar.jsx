
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useWishlist } from "../context/wishlistContext";
import { useAuth } from "../context/authContext";

function Navbar({ cartCount }) {
  const { wishlist } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);


  const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
      logout();
      navigate("/login");
    };

  return (
    <header className="navbar">
      <div className="logo">
        THE GIFTING Co
        <span>EVERY GIFT TELLS A STORY</span>
      </div>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={menuOpen ? "open" : ""}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <a href="/#shop" onClick={() => setMenuOpen(false)}>Shop All</a>
        <a href="/#birthday" onClick={() => setMenuOpen(false)}>Birthday</a>
        <a href="/#anniversary" onClick={() => setMenuOpen(false)}>Anniversary</a>
        <a href="/#personalised" onClick={() => setMenuOpen(false)}>Personalised</a>
        <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>

        {user ? (
          <>
            <Link to="/account" className="account-link" onClick={() => setMenuOpen(false)}>
              My Account
            </Link>

            <button
              className="nav-logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="account-link">
            Login / Sign Up
          </Link>
        )}
      </nav>

      <div className="nav-icons">
        <span>⌕</span>

        <Link to="/wishlist" className="wishlist-nav-icon">
          ♡
          {wishlist.length > 0 && (
            <span className="wishlist-count">{wishlist.length}</span>
          )}
        </Link>

        <div className="nav-cart">
          <Link to="/cart" className="cart-icon">
            🛍
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
