import { useState, useEffect, useMemo } from 'react'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
import ProductList from '../../components/ProductList'
import SearchBar from '../../components/SearchBar'
import SortDropdown from '../../components/SortDropdown'
import AddProductModal from '../../components/AddProductModal'
import Spinner from '../../components/Spinner'
import ErrorMessage from '../../components/ErrorMessage'
import Pagination from '../../components/Pagination'
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getCategories
} from '../../services/api'

function HomePage() {
  const navigate = useNavigate()
  // navigate = function to go to another page with code

  // ================================
  // States (same as before)
  // ================================
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [sortOption, setSortOption] = useState('default')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const ITEMS_PER_PAGE = 8
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
    image: ''
  })

  // ================================
  // Fetch products
  // ================================
  const fetchProducts = () => {
    setIsLoading(true)
    setError(null)
    getProducts()
      .then((data) => {
        setProducts(data)
        setIsLoading(false)
      })
      .catch(() => {
        setError('Failed to load products.')
        setIsLoading(false)
      })
  }

  useEffect(() => { fetchProducts() }, [])

  useEffect(() => {
    getCategories().then((data) => setCategories(data))
  }, [])

  // ================================
  // Search + Sort + Pagination
  // ================================
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  const sortedProducts = useMemo(() => {
    const copy = [...filteredProducts]
    if (sortOption === 'price-low') return copy.sort((a, b) => a.price - b.price)
    if (sortOption === 'price-high') return copy.sort((a, b) => b.price - a.price)
    if (sortOption === 'name') return copy.sort((a, b) => a.title.localeCompare(b.title))
    return copy
  }, [filteredProducts, sortOption])

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE)

  const currentPageProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return sortedProducts.slice(start, start + ITEMS_PER_PAGE)
  }, [sortedProducts, currentPage])

  const handleSearchChange = (value) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const handleSortChange = (value) => {
    setSortOption(value)
    setCurrentPage(1)
  }

  // ================================
  // Modal
  // ================================
  const closeModal = () => {
    setFormData({ title: '', price: '', category: '', description: '', image: '' })
    setEditingProduct(null)
    setIsModalOpen(false)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleEditClick = (product) => {
    setEditingProduct(product)
    setFormData({
      title: product.title,
      price: product.price,
      category: product.category,
      description: product.description || '',
      image: product.thumbnail || ''
    })
    setIsModalOpen(true)
  }

  // ================================
  // Delete
  // ================================
  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This product will be deleted permanently!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e94560',
      cancelButtonColor: '#888',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteProduct(id)
          .then(() => {
            setProducts((prev) => prev.filter((p) => p.id !== id))
            Swal.fire('Deleted!', 'Product has been deleted.', 'success')
          })
          .catch(() => {
            setProducts((prev) => prev.filter((p) => p.id !== id))
            Swal.fire('Deleted!', 'Product has been deleted.', 'success')
          })
      }
    })
  }

  // ================================
  // Form Submit
  // ================================
  const handleFormSubmit = () => {
    if (editingProduct) {
      const updatedData = {
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        description: formData.description,
        thumbnail: formData.image || 'https://via.placeholder.com/150'
      }
      updateProduct(editingProduct.id, updatedData)
        .then(() => {
          setProducts((prev) =>
            prev.map((p) =>
              p.id === editingProduct.id ? { ...p, ...updatedData } : p
            )
          )
          closeModal()
          Swal.fire('Updated!', 'Product updated.', 'success')
        })
        .catch(() => Swal.fire('Error!', 'Failed to update.', 'error'))
    } else {
      const newProduct = {
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        description: formData.description,
        thumbnail: formData.image || 'https://via.placeholder.com/150'
      }
      addProduct(newProduct)
        .then((saved) => {
          setProducts((prev) => [saved, ...prev])
          closeModal()
          Swal.fire('Added!', 'Product added.', 'success')
        })
        .catch(() => Swal.fire('Error!', 'Failed to add.', 'error'))
    }
  }

  // ================================
  // 🆕 Navigate to product detail
  // ================================
  const handleViewDetail = (id) => {
    navigate(`/products/${id}`)
    // goes to ProductDetailPage with that product's id
  }

  // ================================
  // Render
  // ================================
  return (
    <div className="app">

      <div className="app__header">
        <h1 className="app__title">All Products</h1>
        <button
          className="btn btn--add"
          onClick={() => {
            setEditingProduct(null)
            setIsModalOpen(true)
          }}
        >
          + Add Product
        </button>
      </div>

      <div className="app__controls">
        <SearchBar search={search} onSearchChange={handleSearchChange} />
        <SortDropdown sortOption={sortOption} onSortChange={handleSortChange} />
      </div>

      {isLoading && <Spinner />}

      {error && <ErrorMessage message={error} onRetry={fetchProducts} />}

      {!isLoading && !error && (
        <>
          <p className="app__count">
            Showing {currentPageProducts.length} of {sortedProducts.length} products
          </p>

          <ProductList
            products={currentPageProducts}
            onDelete={handleDelete}
            onEdit={handleEditClick}
            onView={handleViewDetail}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <AddProductModal
        isOpen={isModalOpen}
        onClose={closeModal}
        formData={formData}
        onChange={handleFormChange}
        onSubmit={handleFormSubmit}
        categories={categories}
        isEditing={editingProduct !== null}
      />
    </div>
  )
}

export default HomePage