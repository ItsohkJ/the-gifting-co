import { useState } from "react";
import { useAuth } from "../context/authContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

function Account({ cart }) {
  const navigate = useNavigate();
    const { user, logout } = useAuth();

    const addressStorageKey = `savedAddresses_${encodeURIComponent(
      (user?.email || "").toLowerCase()
    )}`;
    const profileStorageKey = `userProfile_${encodeURIComponent(
      (user?.email || "").toLowerCase()
    )}`;

    const [addresses, setAddresses] = useState(() => {
      try {
        return JSON.parse(localStorage.getItem(addressStorageKey)) || [];
      } catch {
        return [];
      }
    });

    const [addressForm, setAddressForm] = useState({
      name: "",
      phone: "",
      pincode: "",
      street: "",
      city: "",
      state: "",
      label: "Home",
    });

    const [editingAddressId, setEditingAddressId] = useState(null);
    const handleLogout = () => {
      logout();
      navigate("/login");
    };
    const [profile, setProfile] = useState(() => {
      try {
        return JSON.parse(localStorage.getItem(profileStorageKey)) || {
          name: user?.name || "",
          email: user?.email || "",
          phone: user?.phone || "",
        };
      } catch {
        return {
          name: user?.name || "",
          email: user?.email || "",
          phone: user?.phone || "",
        };
      }
    });

    const [editing, setEditing] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
      setProfile({
        ...profile,
        [e.target.name]: e.target.value,
      });
    };

        const handleSave = (e) => {
          e.preventDefault();

          localStorage.setItem(profileStorageKey, JSON.stringify(profile));
          setEditing(false);
          setMessage("Your profile has been updated successfully!");
        };
        const handleAddressChange = (e) => {
      setAddressForm({
        ...addressForm,
        [e.target.name]: e.target.value,
      });
    };

    const saveAddresses = (updatedAddresses) => {
      setAddresses(updatedAddresses);
      localStorage.setItem(
        addressStorageKey,
        JSON.stringify(updatedAddresses)
      );
    };

    const handleAddressSubmit = (e) => {
      e.preventDefault();

      if (editingAddressId) {
        const updated = addresses.map((address) =>
          address.id === editingAddressId
            ? { ...addressForm, id: editingAddressId }
            : address
        );

        saveAddresses(updated);
      } else {
        const newAddress = {
          ...addressForm,
          id: Date.now(),
        };

        saveAddresses([...addresses, newAddress]);
      }

      setAddressForm({
        name: "",
        phone: "",
        pincode: "",
        street: "",
        city: "",
        state: "",
        label: "Home",
      });

      setEditingAddressId(null);
    };

    const handleEditAddress = (address) => {
      setAddressForm({
        ...address,
        label: address.label || "Home",
      });

      setEditingAddressId(address.id);
    };

    const handleDeleteAddress = (id) => {
      const updated = addresses.filter((address) => address.id !== id);
      saveAddresses(updated);
    };
      const cartCount = cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
      );

  return (
    <>
      <Navbar cartCount={cartCount} />

      <section className="account-page">
        <div className="account-heading">
          <p>YOUR PERSONAL SPACE</p>
          <h1>My Account</h1>
          <span>Manage your gifting journey with us.</span>
        </div>

        <div className="account-content">
          <div className="account-sidebar">
            <h3>My Account</h3>
            <Link to="/account" className="account-active">
              My Profile
            </Link>
            <Link to="/cart">My Shopping Bag</Link>
            <Link to="/orders">My Orders</Link>
            <Link to="/wishlist">My Wishlist</Link>
          </div>

  
<div className="account-details">
  <h2>Personal Information</h2>

  <p className="account-description">
    Manage your personal details here.
  </p>

  {message && <p className="profile-message">{message}</p>}

  {editing ? (
    <form className="profile-form" onSubmit={handleSave}>
      <div className="profile-field">
        <label>Full Name</label>
        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="profile-field">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="profile-field">
        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          maxLength="10"
          required
        />
      </div>

          <div className="profile-actions">
            <button type="submit">Save Changes</button>
            <button
              type="button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="profile-field">
            <span>Full Name</span>
            <p>{profile.name || "Not added yet"}</p>
          </div>

          <div className="profile-field">
            <span>Email Address</span>
            <p>{profile.email || "Not added yet"}</p>
          </div>

          <div className="profile-field">
            <span>Phone Number</span>
            <p>{profile.phone || "Not added yet"}</p>
          </div>

          <button
            className="edit-profile-button"
            onClick={() => {
              setMessage("");
              setEditing(true);
            }}
          >
            Edit Profile
          </button>

          <div className="account-shortcuts">
            <Link to="/cart">View Shopping Bag →</Link>
            <Link to="/wishlist">View Wishlist →</Link>
          </div>
                      <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
        </>
      )}
      <div className="saved-addresses">
  <h2>My Saved Addresses</h2>

  <p className="account-description">
    Save your delivery addresses for a quicker checkout.
  </p>

  {addresses.map((address) => (
    <div className="saved-address-card" key={address.id}>
      <h3>{address.label}</h3>

      <p><strong>{address.name}</strong></p>
      <p>{address.phone}</p>
      <p>{address.street}</p>
      <p>{address.city}, {address.state} - {address.pincode}</p>

      <div className="address-actions">
        <button onClick={() => handleEditAddress(address)}>
          Edit
        </button>

        <button onClick={() => handleDeleteAddress(address.id)}>
          Delete
        </button>
      </div>
    </div>
  ))}

  <h3>{editingAddressId ? "Edit Address" : "Add New Address"}</h3>

  <form className="profile-form" onSubmit={handleAddressSubmit}>
    <div className="profile-field">
      <label>Address Label</label>
      <select
        name="label"
        value={addressForm.label}
        onChange={handleAddressChange}
      >
        <option>Home</option>
        <option>Work</option>
        <option>Other</option>
      </select>
    </div>

    <div className="profile-field">
      <label>Full Name</label>
      <input name="name" value={addressForm.name} onChange={handleAddressChange} required />
    </div>

    <div className="profile-field">
      <label>Phone Number</label>
      <input name="phone" type="tel" pattern="[0-9]{10}" maxLength="10" value={addressForm.phone} onChange={handleAddressChange} required />
    </div>

    <div className="profile-field">
      <label>House / Street Address</label>
      <input name="street" value={addressForm.street} onChange={handleAddressChange} required />
    </div>

    <div className="profile-field">
      <label>City</label>
      <input name="city" value={addressForm.city} onChange={handleAddressChange} required />
    </div>

    <div className="profile-field">
      <label>State</label>
      <input name="state" value={addressForm.state} onChange={handleAddressChange} required />
    </div>

    <div className="profile-field">
      <label>PIN Code</label>
      <input name="pincode" type="text" pattern="[0-9]{6}" maxLength="6" value={addressForm.pincode} onChange={handleAddressChange} required />
    </div>

    <div className="profile-actions">
      <button type="submit">
        {editingAddressId ? "Update Address" : "Save Address"}
      </button>

      {editingAddressId && (
        <button
          type="button"
          onClick={() => {
            setEditingAddressId(null);
            setAddressForm({
              name: "",
              phone: "",
              pincode: "",
              street: "",
              city: "",
              state: "",
              label: "Home",
            });
          }}
        >
          Cancel
        </button>
      )}
    </div>
  </form>
</div>

    </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Account;
