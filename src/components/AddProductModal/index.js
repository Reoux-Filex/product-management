import Modal from 'react-modal'

Modal.setAppElement('#root')

function AddProductModal({ isOpen, onClose, formData, onChange, onSubmit, categories }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal"
      overlayClassName="modal-overlay"
    >
      <h2 className="modal__title">Add New Product</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="modal__form"
      >
        <label>Product Name</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={onChange}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={onChange}
          required
        />

        {/* 🆕 NEW — Category dropdown instead of text input */}
        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={onChange}
          required
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* 🆕 NEW — Description textarea */}
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={onChange}
          rows="3"
          placeholder="Write a short description..."
        />

        {/* 🆕 NEW — Image URL input */}
        <label>Image URL</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={onChange}
          placeholder="https://example.com/image.jpg"
        />

        <div className="modal__actions">
          <button type="button" className="btn btn--cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn--save">
            Save
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddProductModal