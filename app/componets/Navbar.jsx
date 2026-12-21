"use client";

import { useState } from "react";
import Link from "next/link";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container py-2">
        <Link href="/" className="navbar-brand fw-bold fs-3 text-primary">
          Product<span className="text-dark">Hub</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
        >
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <Link
              href="/"
              className="nav-link fw-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/add-product"
              className="btn btn-primary rounded-pill px-4"
              onClick={() => setMenuOpen(false)}
            >
              + Add Product
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;