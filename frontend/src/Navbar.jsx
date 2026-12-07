function Navbar({ currentPage, setCurrentPage, cartCount }) {
  return (
    <header className="navbar">
      <button className="logo" onClick={() => setCurrentPage("home")}>
        shop<span>nest.</span>
      </button>

      <nav>
        <button className={currentPage === "home" ? "nav-link active" : "nav-link"} onClick={() => setCurrentPage("home")}>Home</button>
        <button className={currentPage === "products" ? "nav-link active" : "nav-link"} onClick={() => setCurrentPage("products")}>Shop</button>
        <button className={currentPage === "account" ? "nav-link active" : "nav-link"} onClick={() => setCurrentPage("account")}>My Account</button>
      </nav>

      <button className="cart-button" onClick={() => setCurrentPage("cart")}>
        Cart <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}

export default Navbar;