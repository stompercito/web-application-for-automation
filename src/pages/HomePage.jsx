import { useState, useEffect } from 'react'
import { useVersion } from '../context/VersionContext'
import { fetchProducts } from '../api/mockApi'
import { categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import './HomePage.css'

function HomePage() {
  const { version } = useVersion()
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetchProducts(searchTerm, version).then(result => {
      if (result.status === 200) {
        setProducts(result.data)
      }
      setLoading(false)
    })
  }, [searchTerm, version])

  const filtered = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory)

  // V1 BUG: placeholder has typo "Serch products..."
  const placeholder = version === 1 ? 'Serch products...' : 'Search products...'

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="home-hero">
          <h1>Welcome to ShopTest</h1>
          <p>Explore our collection and practice your QA skills across different app versions.</p>
        </div>

        <div className="search-filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder={placeholder}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <>
            <p className="result-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>
            <div className="product-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="no-results">No products found. Try a different search term.</div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default HomePage
