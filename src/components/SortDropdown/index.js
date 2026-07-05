function SortDropdown({ sortOption, onSortChange }) {
  // sortOption = current selected value (from App.js)
  // onSortChange = function to tell App.js "user picked a new option"

  return (
    <select
      className="sort-dropdown"
      value={sortOption}
      onChange={(e) => onSortChange(e.target.value)}
    >
      <option value="default">Sort by</option>
      <option value="price-low">Price: Low to High</option>
      <option value="price-high">Price: High to Low</option>
      <option value="name">Name: A to Z</option>
    </select>
  )
}

export default SortDropdown