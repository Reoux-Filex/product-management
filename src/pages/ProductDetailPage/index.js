import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById } from '../../services/api'
import Spinner from '../../components/Spinner'

function ProductDetailPage() {
  const { id } = useParams()
  // useParams() reads the :id from the URL
  // URL: /products/5 → id = "5"

  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setIsLoading(true)
    getProductById(id)
      .then((data) => {
        setProduct(data)
        setIsLoading(false)
      })
      .catch(() => {
        setError('Product not found!')
        setIsLoading(false)
      })
  }, [id])

  if (isLoading) return <Spinner />

  if (error) return (
    <div className="detail-error">
      <p>{error}</p>
      <button className="btn btn--retry" onClick={() => navigate('/')}>
        ← Back to Home
      </button>
    </div>
  )

  if (!product) return null

  return (
    <div className="detail-page">

      <button
        className="detail-page__back"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="detail-page__content">

        <img
          src={product.thumbnail}
          alt={product.title}
          className="detail-page__image"
        />

        <div className="detail-page__info">
          <span className="detail-page__category">{product.category}</span>
          <h1 className="detail-page__title">{product.title}</h1>
          <p className="detail-page__price">${product.price}</p>
          <p className="detail-page__description">{product.description}</p>

          <button
            className="btn btn--add"
            onClick={() => navigate('/')}
          >
            ← Back to Products
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetailPage