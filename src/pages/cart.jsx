
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {

  const updateQuantity = (index, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item, i) =>
          i === index
            ? { ...item, quantity: (item.quantity || 1) + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (index) => {
    setCart((previousCart) =>
      previousCart.filter((_, i) => i !== index)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <>
      <Navbar cartCount={cart.reduce(
        (sum, item) => sum + (item.quantity || 1), 0
      )} />

      <main className="cart-page">
        <div className="cart-heading">
          <p>YOUR SELECTION</p>
          <h1>Shopping Bag</h1>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your shopping bag is empty.</h2>
            <p>Discover something beautiful for someone special.</p>
            <a href="/">CONTINUE SHOPPING</a>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.category} Collection</p>
                    <strong>
                      ₹{item.price.toLocaleString("en-IN")}
                    </strong>

                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(index, -1)}>
                        −
                      </button>
                      <span>{item.quantity || 1}</span>
                      <button onClick={() => updateQuantity(index, 1)}>
                        +
                      </button>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() => removeItem(index)}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h2>Order Summary</h2>
              <p>
                Subtotal <strong>₹{total.toLocaleString("en-IN")}</strong>
              </p>
              <p>Shipping <strong>Calculated at checkout</strong></p>
              <div className="total-line">
                <span>Total</span>
                <strong>₹{total.toLocaleString("en-IN")}</strong>
              </div>
              <Link to="/checkout" className="checkout-button">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Cart;
