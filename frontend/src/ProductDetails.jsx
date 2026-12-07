function ProductDetails({ product, onAdd, goBack }) {
  if (!product) {
    return <main className="page-container"><p>Product not found.</p><button className="primary-button" onClick={goBack}>Back to shop</button></main>;
  }

  return (
    <main className="page-container details-layout">
      <img className="details-image" src={product.image} alt={product.name} />
      <div className="details-info">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="rating">★ {product.rating} customer rating</p>
        <h2>₹{product.price.toLocaleString("en-IN")}</h2>
        <p>{product.description}</p>
        <p className="stock-note">✓ Available for order</p>
        <button className="primary-button" onClick={() => onAdd(product)}>Add to Cart</button>
        <button className="back-button" onClick={goBack}>← Back to products</button>
      </div>
    </main>
  );
}

export default ProductDetails;