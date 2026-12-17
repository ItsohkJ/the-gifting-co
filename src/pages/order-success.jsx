import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

function OrderSuccess() {
  const order = JSON.parse(localStorage.getItem("latestOrder"));

  return (
    <>
      <Navbar cartCount={0} />

      <section className="order-success">
        <div className="success-icon">✓</div>

        <h1>Thank You for Your Order!</h1>

        <p>Your order has been successfully placed.</p>

        {order && (
          <div className="success-details">
            <h3>Order Details</h3>
            <p><strong>Customer:</strong> {order.name}</p>
            <p><strong>Email:</strong> {order.email}</p>
            <p><strong>Payment:</strong> {order.payment}</p>
            <p><strong>Total:</strong> ₹{order.total}</p>
          </div>
        )}

        <Link to="/" className="continue-shopping">
          Continue Shopping
        </Link>
      </section>

      <Footer />
    </>
  );
}

export default OrderSuccess;