import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useVersion } from '../context/VersionContext'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

function ProductCard({ product }) {
  const { version } = useVersion()
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  // V2 BUG: rating is NaN
  const displayRating = product.rating

  const handleAddToCart = async () => {
    await addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  // V1 BUG: distorted image
  const imgStyle = version === 1
    ? { height: '300px', objectFit: 'fill' }
    : { height: '200px', objectFit: 'cover' }

  // V1 BUG: title too small
  const titleStyle = version === 1 ? { fontSize: '8px' } : {}

  // V1 BUG: Add to Cart button is red
  const btnClass = version === 1 ? 'add-to-cart-btn-v1' : 'add-to-cart-btn'

  // V1 BUG: View Details is invisible (transparent text on white)
  const viewDetailsClass = version === 1 ? 'view-details-btn-v1' : 'view-details-btn'

  // V2 BUG: stock always shows In Stock
  const inStock = version === 2 ? true : product.stock > 0

  // V1 BUG: price has extra space after $
  const priceDisplay = version === 1
    ? `$ ${product.price.toFixed(2)}`
    : `$${product.price.toFixed(2)}`

  const stars = '★'.repeat(Math.round(displayRating)) + '☆'.repeat(5 - Math.round(displayRating))

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} style={imgStyle} className="product-img" />
        <span className={`stock-badge ${inStock ? 'in-stock' : 'out-stock'}`}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" style={titleStyle}>{product.name}</h3>
        <div className="product-rating">
          <span className="stars">{stars}</span>
          <span className="rating-num">({displayRating})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">{priceDisplay}</span>
          <div className="product-actions">
            <Link to={`/product/${product.id}`} className={viewDetailsClass}>
              Details
            </Link>
            <button className={btnClass} onClick={handleAddToCart}>
              {added ? '✓ Added!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
