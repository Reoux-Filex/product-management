function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container">
      <p className="error-icon">❌</p>
      <h2 className="error-title">Something went wrong!</h2>
      <p className="error-message">{message}</p>
      <button className="btn btn--retry" onClick={onRetry}>
        Try Again
      </button>
    </div>
  )
}

export default ErrorMessage