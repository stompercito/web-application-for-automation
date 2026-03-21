import { Link, useNavigate } from 'react-router-dom'
import { useVersion } from '../context/VersionContext'
import { useCart } from '../context/CartContext'
import VersionToggle from './VersionToggle'
import './Header.css'

function Header() {
  const { version } = useVersion()
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const versionBadgeClass = version === 1 ? 'badge-v1' : version === 2 ? 'badge-v2' : 'badge-v3'

  // V1 BUG: nav links have negative letter-spacing
  const navStyle = version === 1 ? { letterSpacing: '-5px' } : {}

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <Link to="/" className="logo">
            🛍️ ShopTest
          </Link>
          <span className={`version-badge ${versionBadgeClass}`}>
            V{version}
          </span>
        </div>

        <nav className="nav" style={navStyle}>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/bugs" className="nav-link">Bug Docs</Link>
        </nav>

        <div className="header-right">
          <VersionToggle />
          <button className="cart-btn" onClick={() => navigate('/cart')}>
            <span className="cart-icon">🛒</span>
            {/* V1 BUG: badge positioned incorrectly */}
            <span className={`cart-badge ${version === 1 ? 'cart-badge-v1' : ''}`}>
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
