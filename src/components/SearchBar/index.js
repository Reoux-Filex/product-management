function SearchBar({ search, onSearchChange }) {
  // search = current text typed (comes from App.js)
  // onSearchChange = function to tell App.js "user typed something"

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-bar__input"
      />
    </div>
  )
}

export default SearchBar