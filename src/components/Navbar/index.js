import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  // location.pathname = current URL path
  // e.g. "/" or "/about" or "/products/5"

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        🛍️ Product Management
      </Link>

      <div className="navbar__links">
        <Link
          to="/"
          className={`navbar__link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Home
        </Link>

        <Link
          to="/about"
          className={`navbar__link ${location.pathname === '/about' ? 'active' : ''}`}
        >
          About
        </Link>
      </div>
    </nav>
  )
}

export default Navbar