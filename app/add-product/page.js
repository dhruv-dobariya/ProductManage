
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

function AddProduct() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    description: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }


  async function handleSubmit(e) {
    e.preventDefault();
    setError("");


    if (
      !formData.title.trim() ||
      !formData.price ||
      !formData.category.trim() ||
      !formData.description.trim()
    ) {
      setError("All fields are required.");
      return;
    }

    const price = Number(formData.price);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    try {
      setLoading(true);

    
      const newProduct = {
        title: formData.title.trim(),
        price: price,
        category: formData.category.trim(),
        description: formData.description.trim()
      };

      const response = await fetch(
        "https://dummyjson.com/products/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newProduct)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add product.");
      }

      const data = await response.json();

      const productToSave = {
        ...data,
        ...newProduct,
        id: `local-${Date.now()}`,
        thumbnail: "",
        isLocal: true
      };

      const savedProducts = JSON.parse(
        localStorage.getItem("newProducts") || "[]"
      );

      savedProducts.unshift(productToSave);

      localStorage.setItem(
        "newProducts",
        JSON.stringify(savedProducts)
      );

      alert("Product added successfully!");

      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container py-5">

      
      <div className="text-center mb-4">
        <h1 className="fw-bold text-dark">
          Add New Product
        </h1>

        <p className="text-secondary">
          Enter product information below.
        </p>
      </div>

  
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-7 col-xl-6">

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4 p-md-5">

              <h4 className="fw-bold mb-1">
                Product Information
              </h4>

              <p className="text-secondary small mb-4">
                Fill in all required product details.
              </p>

              <form onSubmit={handleSubmit}>

                
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

             
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Title *
                  </label>

                  <input
                    type="text"
                    name="title"
                    className="form-control py-2"
                    placeholder="Enter product title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

         
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Price *
                  </label>

                  <div className="input-group">
                    <span className="input-group-text">$</span>

                    <input
                      type="number"
                      name="price"
                      className="form-control py-2"
                      placeholder="Enter product price"
                      value={formData.price}
                      onChange={handleChange}
                      min="0.01"
                      step="0.01"
                      required
                    />
                  </div>
                </div>

       
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Product Category *
                  </label>

                  <input
                    type="text"
                    name="category"
                    className="form-control py-2"
                    placeholder="Enter product category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Product Description *
                  </label>

                  <textarea
                    name="description"
                    className="form-control"
                    placeholder="Enter product description"
                    rows="5"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-flex flex-column flex-sm-row gap-2">

                  <button
                    type="submit"
                    className="btn btn-primary flex-grow-1 py-2 fw-semibold"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" />
                        Adding Product...
                      </>
                    ) : (
                      "+ Add Product"
                    )}
                  </button>

                  <Link
                    href="/"
                    className="btn btn-outline-secondary px-4 py-2"
                  >
                    Cancel
                  </Link>

                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default AddProduct;
