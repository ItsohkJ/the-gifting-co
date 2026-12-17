
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";

function Orders({ cart }) {
  const { user } = useAuth();

    const allOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    const orders = allOrders.filter(
      (order) =>
        order.email?.toLowerCase() === user?.email?.toLowerCase()
    );

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <>
      <Navbar cartCount={cartCount} />

      <section className="orders-page">
        <h1>My Orders</h1>
        <p className="orders-subtitle">Your shopping history</p>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <h2>No Orders Yet</h2>
            <p>Your placed orders will appear here.</p>
            <Link to="/" className="continue-shopping">
              Explore Hampers
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order.orderId}>
                <div className="order-card-header">
                  <div>
                    <h3>Order #{order.orderId}</h3>
                    <p>Placed on {order.date}</p>
                  </div>
                  <span className="order-status">{order.status}</span>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div className="order-item" key={index}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity || 1}</p>
                        <p>₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-delivery-details">
                  <h4>Delivery Details</h4>

                  <p><strong>Name:</strong> {order.name}</p>
                  <p><strong>Phone:</strong> {order.phone}</p>
                  <p><strong>Email:</strong> {order.email}</p>
                  <p><strong>Address:</strong> {order.address}</p>
                  <p>
                    {order.city}, {order.state} - {order.pincode}
                  </p>
                </div>

                <div className="order-card-footer">
                  <p>Payment: {order.payment}</p>
                  <h3>Total: ₹{order.total.toLocaleString("en-IN")}</h3>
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

export default Orders;
