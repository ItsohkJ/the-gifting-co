
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/wishlistContext";

function Wishlist({ cart, setCart }) {
  const { wishlist, toggleWishlist } = useWishlist();

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );
        
        const addToCart = (product) => {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
            (item) => item.id === product.id
            );

            if (existingProduct) {
            return previousCart.map((item) =>
                item.id === product.id
                ? { ...item, quantity: (item.quantity || 1) + 1 }
                : item
            );
            }

            return [...previousCart, { ...product, quantity: 1 }];
        });
        };

  return (
    <>
      <Navbar cartCount={cartCount} />

      <section className="wishlist-page">
        <h1>My Wishlist</h1>
        <p>Your favourite gifts, all in one place.</p>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <h2>Your wishlist is empty ♡</h2>
            <p>Start saving the hampers you love!</p>
            <Link to="/">Explore Hampers</Link>
          </div>
        ) : (
          <div className="wishlist-products">
            {wishlist.map((product) => (
              <div className="wishlist-card" key={product.id}>
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                <h3>{product.name}</h3>
                <p>₹{product.price.toLocaleString("en-IN")}</p>

                <div className="wishlist-actions">
                <button onClick={() => addToCart(product)}>
                    Add to Cart
                </button>

                <button onClick={() => toggleWishlist(product)}>
                    Remove ♥
                </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default Wishlist;
