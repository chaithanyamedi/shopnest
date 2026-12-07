import { useState } from "react";
import ProductCard from "./ProductCard";

function Products({ products, onView, onAdd }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="page-container">
      <div className="page-title">
        <p className="eyebrow">THE SHOP</p>
        <h1>All products</h1>
        <p>Browse our collection and find something you like.</p>
      </div>

      <div className="shop-tools">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>All</option>
          <option>Fashion</option>
          <option>Electronics</option>
          <option>Home</option>
        </select>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onView={onView} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <p className="empty-message">No products found. Try another search.</p>
      )}
    </main>
  );
}

export default Products;