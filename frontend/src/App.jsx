import { useEffect, useState } from "react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Home from "./Home.jsx";
import Products from "./Products.jsx";
import ProductDetails from "./ProductDetails.jsx";
import Cart from "./Cart.jsx";
import Checkout from "./Checkout.jsx";
import Account from "./Account.jsx";
import NotFound from "./NotFound.jsx";
import fallbackProducts from "./productData.js";
import "./App.css";

function removeDuplicateProducts(products) {
  const seen = new Set();

  return products.filter((product) => {
    const key = `${product.id ?? ""}|${product.name ?? ""}|${product.image ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState(fallbackProducts);

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopnest-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to fetch products");
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(removeDuplicateProducts(data));
        }
      })
      .catch(() => {
        // The local product catalog is used when Spring Boot is not running.
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("shopnest-cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    const foundItem = cart.find((item) => item.id === product.id);

    if (foundItem) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    alert(`${product.name} added to cart!`);
  }

  function changeQuantity(productId, changeAmount) {
    setCart(cart
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + changeAmount }
          : item
      )
      .filter((item) => item.quantity > 0));
  }

  function removeFromCart(productId) {
    setCart(cart.filter((item) => item.id !== productId));
  }

  function viewProduct(product) {
    setSelectedProduct(product);
    setCurrentPage("details");
    window.scrollTo(0, 0);
  }

  function completeOrder(order) {
    const savedOrders = JSON.parse(localStorage.getItem("shopnest-orders") || "[]");
    localStorage.setItem("shopnest-orders", JSON.stringify([order, ...savedOrders]));
    setCart([]);
  }

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  function showPage() {
    if (currentPage === "home") {
      return <Home products={products} onView={viewProduct} onAdd={addToCart} setCurrentPage={setCurrentPage} />;
    }

    if (currentPage === "products") {
      return <Products products={products} onView={viewProduct} onAdd={addToCart} />;
    }

    if (currentPage === "details") {
      return <ProductDetails product={selectedProduct} onAdd={addToCart} goBack={() => setCurrentPage("products")} />;
    }

    if (currentPage === "cart") {
      return <Cart cart={cart} onChangeQuantity={changeQuantity} onRemove={removeFromCart} setCurrentPage={setCurrentPage} />;
    }

    if (currentPage === "checkout") {
      return <Checkout cart={cart} onOrderComplete={completeOrder} setCurrentPage={setCurrentPage} />;
    }

    if (currentPage === "account") {
      return <Account setCurrentPage={setCurrentPage} />;
    }

    return <NotFound setCurrentPage={setCurrentPage} />;
  }

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cartCount={cartItemCount}
      />
      {showPage()}
      <Footer />
    </div>
  );
}

export default App;
