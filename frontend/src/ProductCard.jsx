function ProductCard({ product, onView, onAdd }) {
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onView(product)}>
        <img src={product.image} alt={product.name} />
      </button>
      <div className="product-info">
        <p className="category-label">{product.category}</p>
        <button className="product-name" onClick={() => onView(product)}>{product.name}</button>
        <div className="rating">★ {product.rating}</div>
        <div className="price-row">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
        </div>
        <button className="add-button" onClick={() => onAdd(product)}>Add to Cart</button>
      </div>
    </article>
  );
}

export default ProductCard;