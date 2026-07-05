import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProductDetailPage from './pages/ProductDetailPage'
import './index.css'

// ================================
// 404 Not Found Page
// ================================
function NotFoundPage() {
  return (
    <div className="not-found">
      <h1 className="not-found__emoji">😢</h1>
      <h2 className="not-found__title">404 - Page Not Found</h2>
      <p className="not-found__text">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="not-found__btn">
        ← Back to Home
      </Link>
    </div>
  )
}

// ================================
// Main App
// ================================
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App