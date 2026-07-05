function Pagination({ currentPage, totalPages, onPageChange }) {
  // currentPage = which page we're on right now
  // totalPages  = how many pages total
  // onPageChange = function to tell App.js "user clicked page X"

  // Don't show pagination if only 1 page
  if (totalPages <= 1) return null

  return (
    <div className="pagination">

      {/* Previous button */}
      <button
        className="pagination__btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ← Prev
      </button>

      {/* Page number buttons */}
      {Array.from({ length: totalPages }).map((_, index) => {
        const pageNumber = index + 1
        return (
          <button
            key={pageNumber}
            className={`pagination__btn ${currentPage === pageNumber ? 'active' : ''}`}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        )
      })}

      {/* Next button */}
      <button
        className="pagination__btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next →
      </button>

    </div>
  )
}

export default Pagination