import { useState } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [products, setProducts] = useState([]);
  const [statusMessage, setStatusMessage] = useState({
    type: "idle",
    text: 'Click "Fetch Products" to load records from the API.',
  });
  const [isLoading, setIsLoading] = useState(false);

  // ---------------- Task 1: GET - Fetch Products ----------------
  async function fetchProducts() {
    setIsLoading(true);
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setStatusMessage({
        type: "success",
        text: `Products fetched successfully! (${response.data.length} items loaded)`,
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: `Failed to fetch products: ${error.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  }

  // ---------------- Task 2: POST - Add Product ----------------
  async function addProduct() {
    setIsLoading(true);
    try {
      const payload = {
        title: "Wireless Headphones",
        body: "Bluetooth headphones with noise cancellation",
      };

      const response = await axios.post(API_URL, payload);
      const created = response.data;

      setProducts((prevProducts) => {
        // Ensure a unique React key if JSONPlaceholder returns id 101 multiple times
        const idExists = prevProducts.some((item) => item.id === created.id);
        const productToAdd = idExists
          ? { ...created, id: Date.now() }
          : created;
        return [productToAdd, ...prevProducts];
      });

      setStatusMessage({
        type: "success",
        text: `Product "${created.title}" added successfully!`,
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: `Failed to add product: ${error.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  }

  // ---------------- Task 3: PUT - Update Product (ID: 1) ----------------
  async function updateProduct() {
    setIsLoading(true);
    try {
      const payload = {
        title: "Updated Laptop",
        body: "Laptop with 16GB RAM and 512GB SSD",
      };

      const response = await axios.put(`${API_URL}/1`, payload);
      const updated = response.data;

      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === 1
            ? { ...product, title: updated.title, body: updated.body }
            : product
        )
      );

      setStatusMessage({
        type: "success",
        text: "Product with ID 1 updated successfully!",
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: `Failed to update product: ${error.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  }

  // ---------------- Task 4: DELETE - Remove Product (ID: 1) ----------------
  async function deleteProduct() {
    setIsLoading(true);
    try {
      await axios.delete(`${API_URL}/1`);

      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== 1)
      );

      setStatusMessage({
        type: "success",
        text: "Product with ID 1 deleted successfully!",
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: `Failed to delete product: ${error.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="panel">
        <header className="panel-header">
          <span className="badge">Assignment 9 • React + Axios</span>
          <h1>Product Management System</h1>
          <p className="subtitle">
            Manage product records using <code>axios.get</code>,{" "}
            <code>axios.post</code>, <code>axios.put</code>, and{" "}
            <code>axios.delete</code>.
          </p>
        </header>

        <div className="actions">
          <button
            type="button"
            className="btn btn-fetch"
            onClick={fetchProducts}
            disabled={isLoading}
          >
            Fetch Products
          </button>
          <button
            type="button"
            className="btn btn-add"
            onClick={addProduct}
            disabled={isLoading}
          >
            Add Product
          </button>
          <button
            type="button"
            className="btn btn-update"
            onClick={updateProduct}
            disabled={isLoading}
          >
            Update Product
          </button>
          <button
            type="button"
            className="btn btn-delete"
            onClick={deleteProduct}
            disabled={isLoading}
          >
            Delete Product
          </button>
        </div>

        <p className={`status-banner ${statusMessage.type}`}>
          {isLoading ? "Processing API request..." : statusMessage.text}
        </p>

        <section className="list-section">
          <h2>Product List ({products.length})</h2>
          {products.length === 0 ? (
            <p className="empty-state">
              No products in state yet. Fetch products or add a new one.
            </p>
          ) : (
            <div className="product-list">
              {products.map((product) => (
                <article key={product.id} className="product-card">
                  <span className="product-id">ID: {product.id}</span>
                  <h3 className="product-title">
                    Product Name: {product.title}
                  </h3>
                  <p className="product-body">
                    Description: {product.body}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
