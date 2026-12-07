import { useState } from "react";

function Account({ setCurrentPage }) {
  const savedProfile = JSON.parse(localStorage.getItem("shopnest-profile")) || {
    name: "Your Name",
    email: "yourmail@gmail.com",
    phone: ""
  };

  const [profile, setProfile] = useState(savedProfile);
  const [message, setMessage] = useState("");
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("shopnest-orders") || "[]"));

  function handleChange(event) {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value
    });
  }

  function saveProfile(event) {
    event.preventDefault();
    localStorage.setItem("shopnest-profile", JSON.stringify(profile));
    setMessage("Profile updated successfully!");
  }

  function deleteOrder(orderId) {
    if (!window.confirm("Delete this order?")) return;

    const remainingOrders = orders.filter((order) => order.id !== orderId);
    setOrders(remainingOrders);
    localStorage.setItem("shopnest-orders", JSON.stringify(remainingOrders));
  }

  function deleteAllOrders() {
    if (!window.confirm("Delete all orders?")) return;

    setOrders([]);
    localStorage.setItem("shopnest-orders", "[]");
  }

  return (
    <main className="account-container">
      <div className="account-heading">
        <p className="eyebrow">MY SHOPNEST</p>
        <h1>My Account</h1>
        <p>Manage your profile and shopping activity.</p>
      </div>

      <div className="account-layout">
        <div className="profile-card">
          <div className="profile-avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>

          <h2>{profile.name}</h2>
          <p>{profile.email}</p>

          <div className="profile-line"></div>

          <button onClick={() => setCurrentPage("products")}>
            Continue Shopping →
          </button>
        </div>

        <div className="account-content">
          <section className="account-box">
            <div className="box-heading">
              <div>
                <h2>Personal Information</h2>
                <p>Update your personal details here.</p>
              </div>
              <span className="box-icon">👤</span>
            </div>

            <form onSubmit={saveProfile}>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />

              <button className="save-button" type="submit">
                Save Changes
              </button>

              {message && (
                <p className={message.startsWith("Profile updated") ? "success-message" : "error-message"}>
                  {message}
                </p>
              )}
            </form>
          </section>

          <section className="account-box">
            <div className="box-heading">
              <div>
                <h2>My Orders</h2>
                <p>Review your recent purchases.</p>
              </div>
              {orders.length > 0 ? (
                <button className="delete-all-button" onClick={deleteAllOrders}>Delete All</button>
              ) : (
                <span className="box-icon">📦</span>
              )}
            </div>

            {orders.length === 0 ? (
              <div className="order-empty">
                <span>🛍️</span>
                <h3>Ready to shop?</h3>
                <p>Your shopping journey starts here.</p>
                <button onClick={() => setCurrentPage("products")}>Browse Products</button>
              </div>
            ) : (
              <div className="order-list">
                {orders.map((order) => (
                  <article className="order-item" key={order.id}>
                    <div>
                      <strong>{order.id}</strong>
                      <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                      <p>{order.items.map((item) => `${item.name} × ${item.quantity}`).join(", ")}</p>
                    </div>
                    <div>
                      <strong>₹{order.total.toLocaleString("en-IN")}</strong>
                      <p>{order.status}</p>
                      <button className="delete-order-button" onClick={() => deleteOrder(order.id)}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="account-box">
            <h2>Quick Links</h2>

            <div className="quick-links">
              <button onClick={() => setCurrentPage("products")}>
                <span>🛒</span>
                <div>
                  <strong>Browse Products</strong>
                  <p>Explore our collection</p>
                </div>
                <span className="arrow">→</span>
              </button>

              <button onClick={() => setCurrentPage("cart")}>
                <span>🛍️</span>
                <div>
                  <strong>Shopping Cart</strong>
                  <p>View your selected products</p>
                </div>
                <span className="arrow">→</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Account;