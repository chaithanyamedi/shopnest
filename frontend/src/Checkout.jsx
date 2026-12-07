import { useState } from "react";

function Checkout({ cart, onOrderComplete, setCurrentPage }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleSubmit(event) {
    event.preventDefault();
    if (cart.length === 0) {
      setCurrentPage("products");
      return;
    }

    setError("");
    onOrderComplete({
      id: `SN-${Date.now()}`,
      customer: { name, phone, address },
      items: cart.map(({ id, name: itemName, price, quantity }) => ({
        productId: id,
        name: itemName,
        price,
        quantity
      })),
      total,
      status: "placed",
      createdAt: new Date().toISOString()
    });
    setCurrentPage("account");
    alert("Thank you, " + name + "! Your demo order has been placed.");
  }

  return (
    <main className="page-container checkout-container">
      <div className="page-title"><p className="eyebrow">ALMOST THERE</p><h1>Checkout</h1><p>This is a demo checkout. No payment will be collected.</p></div>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>Full name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" /></label>
        <label>Phone number<input required type="tel" pattern="[0-9]{10}" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="10-digit mobile number" /></label>
        <label>Delivery address<textarea required value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Enter your full address" rows="4" /></label>
        <div className="checkout-total"><span>Order total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
        {error && <p role="alert" className="error-message">{error}</p>}
        <button className="primary-button full-button" type="submit">Place demo order</button>
        <button className="back-button" type="button" onClick={() => setCurrentPage("cart")}>Back to cart</button>
      </form>
    </main>
  );
}

export default Checkout;