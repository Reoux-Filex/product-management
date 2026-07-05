function ProductCard({ product, onDelete, onEdit, onView }) {
  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-card__image"
        onClick={() => onView(product.id)}
        style={{ cursor: 'pointer' }}
      />

      <div className="product-card__info">
        <h3
          className="product-card__title"
          onClick={() => onView(product.id)}
          style={{ cursor: 'pointer' }}
        >
          {product.title}
        </h3>
        <p className="product-card__category">{product.category}</p>
        <p className="product-card__price">${product.price}</p>
      </div>

      <div className="product-card__actions">
        <button className="btn btn--edit" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button className="btn btn--delete" onClick={() => onDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default ProductCard