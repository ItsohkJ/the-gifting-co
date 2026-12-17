
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function Checkout({ cart, setCart }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const addressStorageKey = `savedAddresses_${encodeURIComponent(
        (user?.email || "").toLowerCase()
      )}`;

      const [savedAddresses, setSavedAddresses] = useState(() => {
        try {
          const addresses = JSON.parse(
            localStorage.getItem(addressStorageKey) || "[]"
          );
          return Array.isArray(addresses) ? addresses : [];
        } catch {
          return [];
        }
      });

      useEffect(() => {
        const refreshSavedAddresses = () => {
          try {
            const addresses = JSON.parse(
              localStorage.getItem(addressStorageKey) || "[]"
            );
            setSavedAddresses(Array.isArray(addresses) ? addresses : []);
          } catch {
            setSavedAddresses([]);
          }
        };

        const handleStorageChange = (event) => {
          if (event.key === addressStorageKey) {
            refreshSavedAddresses();
          }
        };

        window.addEventListener("storage", handleStorageChange);
        return () => {
          window.removeEventListener("storage", handleStorageChange);
        };
      }, [addressStorageKey]);

      const [selectedAddress, setSelectedAddress] = useState("");
      const [deliveryDetails, setDeliveryDetails] = useState({
        name: user?.name || "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
      });

      const handleAddressSelect = (e) => {
        const addressId = e.target.value;
        setSelectedAddress(addressId);

        const address = savedAddresses.find(
          (item) => String(item.id) === addressId
        );

        if (address) {
          setDeliveryDetails({
            name: address.name,
            phone: address.phone,
            address: address.street,
            city: address.city,
            state: address.state,
            pincode: address.pincode,
          });
        }
      };

      const handleDeliveryChange = (e) => {
        setDeliveryDetails({
          ...deliveryDetails,
          [e.target.name]: e.target.value,
        });
      };
  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1), 0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

const handleOrderSubmit = (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const order = {
    orderId: "TG" + Date.now(),
    date: new Date().toLocaleDateString("en-IN"),
    name: formData.get("name"),
    email: user?.email || formData.get("email"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    city: formData.get("city"),
    state: formData.get("state"),
    pincode: formData.get("pincode"),
    payment: formData.get("payment"),
    total: subtotal,
    items: cart,
    status: "Order Placed",
  };

  const previousOrders = JSON.parse(
    localStorage.getItem("orders") || "[]"
  );

  localStorage.setItem(
    "orders",
    JSON.stringify([order, ...previousOrders])
  );

  localStorage.setItem("latestOrder", JSON.stringify(order));

  setCart([]);

  navigate("/order-success");
};

  if (cart.length === 0) {
    return (
      <>
        <Navbar cartCount={cartCount} />
        <section className="checkout-empty">
          <h2>Your shopping bag is empty.</h2>
          <Link to="/">Explore Hampers</Link>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar cartCount={cartCount} />

      <section className="checkout-page">
        <div className="checkout-heading">
          <p>ALMOST THERE</p>
          <h1>Checkout</h1>
          <span>Let's get your beautiful gifts delivered.</span>
        </div>

        <div className="checkout-layout">

          <div className="checkout-form">
            <h2>Delivery Information</h2>

            <div className="saved-address-selector">
              <label htmlFor="saved-address">Select a Saved Address</label>

              <select
                id="saved-address"
                value={selectedAddress}
                onChange={handleAddressSelect}
                disabled={savedAddresses.length === 0}
              >
                <option value="">
                  {savedAddresses.length > 0
                    ? "Enter a new address"
                    : "No saved addresses yet"}
                </option>

                {savedAddresses.map((address) => (
                  <option key={address.id} value={address.id}>
                    {address.label} - {address.city}
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleOrderSubmit}>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={deliveryDetails.name}
                onChange={handleDeliveryChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                defaultValue={user?.email || ""}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={deliveryDetails.phone}
                onChange={handleDeliveryChange}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />

              <label>Address</label>
              <textarea
                name="address"
                value={deliveryDetails.address}
                onChange={handleDeliveryChange}
                required
              />

              <label>City</label>
              <input
                name="city"
                value={deliveryDetails.city}
                onChange={handleDeliveryChange}
                required
              />

              <label>State</label>
              <input
                name="state"
                value={deliveryDetails.state}
                onChange={handleDeliveryChange}
                required
              />

              <label>PIN Code</label>
              <input
                name="pincode"
                value={deliveryDetails.pincode}
                onChange={handleDeliveryChange}
                pattern="[0-9]{6}"
                maxLength="6"
                required
              />
                <h3 className="payment-heading">Payment Method</h3>

                <label className="payment-option">
                <input type="radio" name="payment" value="COD" defaultChecked />
                Cash on Delivery
                </label>

                <label className="payment-option">
                <input type="radio" name="payment" value="UPI" />
                UPI Payment
                </label>

                <label className="payment-option">
                <input type="radio" name="payment" value="Card" />
                Debit / Credit Card
                </label>

              <button type="submit">Continue to Payment</button>
            </form>
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity || 1}</p>
                  <strong>
                    ₹{(item.price * (item.quantity || 1)).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            ))}

            <div className="checkout-total">
              <p>Subtotal <span>₹{subtotal.toLocaleString("en-IN")}</span></p>
              <p>Shipping <span>Calculated next</span></p>
              <h3>Total <span>₹{subtotal.toLocaleString("en-IN")}</span></h3>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Checkout;
