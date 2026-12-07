import ProductCard from "./ProductCard";

function Home({ products, onView, onAdd, setCurrentPage }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO SHOPNEST</p>
          <h1>Find your everyday<br /><span>favourites.</span></h1>
          <p className="hero-text">Simple finds, useful products and little things that make your day better.</p>
          <button className="primary-button" onClick={() => setCurrentPage("products")}>Explore Products <span>→</span></button>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000" alt="Shopping store" />
          <div className="hero-tag">A little something<br />for everyone.</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">OUR PICKS</p><h2>Popular products</h2></div>
          <button className="text-button" onClick={() => setCurrentPage("products")}>View all products →</button>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onView={onView} onAdd={onAdd} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;