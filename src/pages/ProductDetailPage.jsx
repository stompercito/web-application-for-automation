import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useVersion } from '../context/VersionContext'
import { useCart } from '../context/CartContext'
import { fetchProductRatings } from '../api/mockApi'
import { products } from '../data/products'
import './ProductDetailPage.css'

function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { version } = useVersion()
  const { addToCart } = useCart()
  const [rating, setRating] = useState(null)
  const [added, setAdded] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const product = products.find(p => p.id === parseInt(id))

  useEffect(() => {
    if (product) {
      fetchProductRatings(product.id, version).then(result => {
        if (result.status === 200) {
          setRating(result.data.rating)
        }
      })
    }
  }, [product, version])

  if (!product) {
    return <div className="detail-not-found">Product not found.</div>
  }

  const handleAddToCart = async () => {
    for (let i = 0; i < quantity; i++) {
      await addToCart(product)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const inStock = version === 2 ? true : product.stock > 0
  const priceDisplay = version === 1 ? `$ ${product.price.toFixed(2)}` : `$${product.price.toFixed(2)}`
  const stars = rating !== null && !isNaN(rating)
    ? '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating))
    : '☆☆☆☆☆'

  return (
    <div className="detail-page">
      <div className="detail-container">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <div className="detail-grid">
          <div className="detail-img-wrap">
            <img src={product.image} alt={product.name} className="detail-img" />
          </div>
          <div className="detail-info">
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title">{product.name}</h1>
            <div className="detail-rating">
              <span className="stars">{stars}</span>
              <span className="rating-val">
                {rating !== null ? (isNaN(rating) ? 'NaN' : rating.toFixed(1)) : '...'} / 5
              </span>
            </div>
            <p className="detail-price">{priceDisplay}</p>
            <p className="detail-desc">{product.description}</p>
            <div className="detail-meta">
              <span>Brand: <strong>{product.brand}</strong></span>
              <span className={`stock-status ${inStock ? 'in-stock' : 'out-stock'}`}>
                {inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </span>
            </div>
            <div className="detail-actions">
              <div className="qty-selector">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
              <button className="add-btn" onClick={handleAddToCart} disabled={!inStock}>
                {added ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
