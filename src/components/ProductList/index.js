import ProductCard from '../ProductCard'

function ProductList({ products, onDelete, onEdit, onView }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
          onEdit={onEdit}
          onView={onView}
        />
      ))}
    </div>
  )
}

export default ProductList