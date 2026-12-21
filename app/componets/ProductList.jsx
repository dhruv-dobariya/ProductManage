"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const API_URL = "https://dummyjson.com";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/products?limit=0`);

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();

      const savedProducts = JSON.parse(
        localStorage.getItem("newProducts") || "[]"
      );

      setProducts([...savedProducts, ...data.products]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function initialize() {
      try {
        const response = await fetch(`${API_URL}/products?limit=0`);

        if (!response.ok) {
          throw new Error("Unable to fetch products");
        }

        const data = await response.json();
        const savedProducts = JSON.parse(
          localStorage.getItem("newProducts") || "[]"
        );

        setProducts([...savedProducts, ...data.products]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, []);

  async function handleSearch(value) {
    setSearch(value);

    if (!value.trim()) {
      fetchProducts();
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/products/search?q=${encodeURIComponent(value)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();

      const savedProducts = JSON.parse(
        localStorage.getItem("newProducts") || "[]"
      );

      const localResults = savedProducts.filter((product) =>
        product.title.toLowerCase().includes(value.toLowerCase())
      );

      setProducts([...localResults, ...data.products]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container py-5">
      <div className="row align-items-center mb-4">
        <div className="col-md-8 mb-3 mb-md-0">
          <h1 className="fw-bold text-dark mb-2">
            Product Management
          </h1>
          <p className="text-secondary mb-0">
            Explore and manage your complete product collection.
          </p>
        </div>

        <div className="col-md-4 text-md-end">
          <Link
            href="/add-product"
            className="btn btn-primary rounded-pill px-4 py-2"
          >
            + Add New Product
          </Link>
        </div>
      </div>

      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-3">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <span className="text-secondary">⌕</span>
            </span>

            <input
              type="text"
              className="form-control border-start-0 py-2"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div
            className="spinner-border text-primary"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-secondary mt-3">Loading products...</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span>{error}</span>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={fetchProducts}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">All Products</h5>
            <span className="badge bg-primary rounded-pill px-3 py-2">
              {products.length} Products
            </span>
          </div>

          {products.length > 0 ? (
            <div className="row g-4">
              {products.map((product) => (
                <div
                  className="col-12 col-sm-6 col-lg-4 col-xl-3"
                  key={product.id}
                >
                  <div className="card product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-decoration-none"
                    >
                      <div className="product-image-wrapper bg-light">
                        <Image
                          src={
                            product.thumbnail ||
                            "https://placehold.co/400x300?text=Product"
                          }
                          alt={product.title}
                          className="product-image"
                          width={400}
                          height={300}
                          sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, (max-width: 1199px) 33vw, 25vw"
                        />
                      </div>
                    </Link>

                    <div className="card-body d-flex flex-column p-3">
                      <span className="badge bg-primary-subtle text-primary align-self-start mb-2 text-capitalize">
                        {product.category}
                      </span>

                      <h5 className="card-title fw-bold text-dark product-title">
                        {product.title}
                      </h5>

                      <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
                        <h5 className="text-primary fw-bold mb-0">
                          ${product.price}
                        </h5>

                        <Link
                          href={`/products/${product.id}`}
                          className="btn btn-outline-primary btn-sm rounded-pill px-3"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center bg-light rounded-4 py-5">
              <h4 className="fw-bold">No Products Found</h4>
              <p className="text-secondary mb-0">
                Try searching with another product name.
              </p>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default ProductList;