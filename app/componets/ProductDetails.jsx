
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

function ProductDetails({ id }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const savedProducts = JSON.parse(
          localStorage.getItem("newProducts") || "[]"
        );

        const localProduct = savedProducts.find(
          (item) => String(item.id) === String(id)
        );

        if (localProduct) {
          setProduct(localProduct);
          return;
        }

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>

        <p className="text-secondary mt-3">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger">
          {error || "Product not found"}
        </div>

        <Link
          href="/"
          className="btn btn-primary rounded-pill px-4"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <main className="container py-5">

      <div className="mb-4">
        <Link
          href="/"
          className="btn btn-outline-secondary rounded-pill px-4"
        >
          ← Back to Products
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        <div className="row g-0">

          <div className="col-12 col-lg-6 bg-light">

            <div className="detail-image-wrapper">
              <Image
                src={
                  product.thumbnail ||
                  "https://placehold.co/500x400?text=Product"
                }
                alt={product.title}
                className="detail-image"
                width={500}
                height={400}
                sizes="(max-width: 991px) 100vw, 50vw"
              />
            </div>

          </div>

          <div className="col-12 col-lg-6">

            <div className="card-body p-4 p-md-5">

              <span className="badge bg-primary-subtle text-primary text-capitalize px-3 py-2 mb-3">
                {product.category}
              </span>

              <h1 className="fw-bold text-dark mb-3">
                {product.title}
              </h1>

              <h2 className="text-primary fw-bold mb-4">
                ${product.price}
              </h2>

              <h5 className="fw-bold mb-2">
                Product Description
              </h5>

              <p className="text-secondary lh-lg">
                {product.description}
              </p>

              <hr />

              <div className="row g-3 mb-4">

                <div className="col-6">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-secondary">
                      Brand
                    </small>

                    <h6 className="fw-bold mt-2 mb-0">
                      {product.brand || "Not available"}
                    </h6>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-secondary">
                      Rating
                    </small>

                    <h6 className="fw-bold mt-2 mb-0">
                      {product.rating ?? "Not available"}
                    </h6>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-secondary">
                      Stock
                    </small>

                    <h6 className="fw-bold mt-2 mb-0">
                      {product.stock ?? "Not available"}
                    </h6>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-light rounded-3 p-3 h-100">
                    <small className="text-secondary">
                      Product ID
                    </small>

                    <h6 className="fw-bold mt-2 mb-0 text-break">
                      {product.id}
                    </h6>
                  </div>
                </div>

              </div>

              <Link
                href="/"
                className="btn btn-primary rounded-pill px-4 py-2"
              >
                ← Back to Home
              </Link>

            </div>
          </div>

        </div>
      </div>

    </main>
  );
}

export default ProductDetails;
