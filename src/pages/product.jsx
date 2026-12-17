
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useWishlist } from "../context/wishlistContext";
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import products from '../data/products';


function Product({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const { wishlist, toggleWishlist } = useWishlist();

    const isWishlisted = wishlist.some(
      (item) => item.id === product?.id
    );
  const addToCart = () => {
  setCart((previousCart) => {
    const existingProduct = previousCart.find(
      (item) => item.id === product.id
    );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: (item.quantity || 1) + quantity,
              }
            : item
        );
      }

      return [...previousCart, { ...product, quantity }];
    });

    setMessage(`${quantity} item(s) added to your shopping bag!`);
  };

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>
        <button onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <>
      <Navbar
        cartCount={cart.reduce(
          (total, item) => total + (item.quantity || 1),
          0
        )}
      />

      <main className="product-detail-page">
        <div className="product-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <span className="product-tag">{product.tag}</span>
      </div>

        <div className="product-detail-info">
          <p>{product.category} Collection</p>

          <h3>
          <Link
            to={`/product/${product.id}`}
            className="product-name-link"
          >
            {product.name}
          </Link>
        </h3>

          <div className="product-detail-price">
            <strong>₹{product.price.toLocaleString('en-IN')}</strong>
            <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>
          </div>

          <p className="product-description">
            A thoughtfully curated gift hamper, beautifully
            presented to make every special occasion memorable.
          </p>

          <div className="detail-quantity">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              −
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

          <button className="detail-add-button" onClick={addToCart}>
            ADD TO CART
          </button>
          <button
            className={`product-wishlist-button ${isWishlisted ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
          >
            {isWishlisted ? "♥ Added to Wishlist" : "♡ Add to Wishlist"}
          </button>
          {message && <p role="status">{message}</p>}

          <p className="product-delivery">
            Beautifully packed and delivered with love.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Product;
