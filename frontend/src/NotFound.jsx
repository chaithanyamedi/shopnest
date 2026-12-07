function NotFound({ setCurrentPage }) {
  return (
    <main className="page-container empty-cart">
      <h1>Page not found</h1>
      <p>The page you are looking for is not available.</p>
      <button className="primary-button" onClick={() => setCurrentPage("home")}>Go to home</button>
    </main>
  );
}

export default NotFound;