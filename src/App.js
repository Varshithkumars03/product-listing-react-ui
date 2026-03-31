import React, { useState } from "react";
import "./App.css";

const productsData = [
  { id: 1, name: "iPhone 14", category: "Mobile", price: 800 },
  { id: 2, name: "Samsung TV", category: "Electronics", price: 1200 },
  { id: 3, name: "Nike Air Max", category: "Fashion", price: 150 },
  { id: 4, name: "MacBook Air", category: "Laptop", price: 1500 },
  { id: 5, name: "Boat Headphones", category: "Electronics", price: 200 },
  { id: 6, name: "Puma Hoodie", category: "Fashion", price: 90 }
];

export default function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = productsData.filter(product => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="app-container">
      <h1 className="title">Product Explorer</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search products..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FILTERS */}
      <div className="filters">
        {["All", "Mobile", "Electronics", "Fashion", "Laptop"].map(cat => (
          <button
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      <div className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div className="card" key={product.id}>
              <span className="badge">{product.category}</span>

              <h2>{product.name}</h2>

              <p className="price">${product.price}</p>

              <button
                className="buy-btn"
                onClick={() => setSelectedProduct(product)}
              >
                View
              </button>
            </div>
          ))
        ) : (
          <p className="no-data">No products found</p>
        )}
      </div>

      {/* MODAL (VIEW DETAILS) */}
      {selectedProduct && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{selectedProduct.name}</h2>
            <p><strong>Category:</strong> {selectedProduct.category}</p>
            <p><strong>Price:</strong> ${selectedProduct.price}</p>

            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}