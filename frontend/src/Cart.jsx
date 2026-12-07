function Cart({ cart, onChangeQuantity, onRemove, setCurrentPage }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <main className="page-container empty-cart">
        <div className="empty-icon">🛍️</div>
        <h1>Your cart is empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <button className="primary-button" onClick={() => setCurrentPage("products")}>Start shopping</button>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="page-title"><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString("en-IN")}</p>
                <button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button>
              </div>
              <div className="quantity-control">
                <button onClick={() => onChangeQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => onChangeQuantity(item.id, 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <aside className="summary-card">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Items</span><span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
          <div className="summary-line"><span>Delivery</span><span className="free-text">Free</span></div>
          <div className="summary-line total-line"><strong>Total</strong><strong>₹{total.toLocaleString("en-IN")}</strong></div>
          <button className="primary-button full-button" onClick={() => setCurrentPage("checkout")}>Continue to checkout</button>
        </aside>
      </div>
    </main>
  );
}

export default Cart;