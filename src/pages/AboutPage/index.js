function AboutPage() {
  return (
    <div className="about-page">
      <h1 className="about-page__title">About This App</h1>

      <div className="about-page__card">
        <h2>🛍️ Product Management System</h2>
        <p>A full featured product management app built with React JS.</p>
      </div>

      <div className="about-page__card">
        <h2>🔧 Technologies Used</h2>
        <ul>
          <li>React JS</li>
          <li>React Router DOM</li>
          <li>Axios</li>
          <li>JSON Server</li>
          <li>SweetAlert2</li>
          <li>React Modal</li>
        </ul>
      </div>

      <div className="about-page__card">
        <h2>✅ Features</h2>
        <ul>
          <li>View all products</li>
          <li>Add new product</li>
          <li>Edit product</li>
          <li>Delete product</li>
          <li>Search and sort</li>
          <li>Pagination</li>
          <li>Responsive design</li>
        </ul>
      </div>
    </div>
  )
}

export default AboutPage