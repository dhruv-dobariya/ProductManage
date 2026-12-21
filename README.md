# 🛍️ Product Management Application

A responsive **Product Management Application** built using **Next.js, React.js, JavaScript, and Bootstrap 5**. This application allows users to view products, search products, check product details, and add new products.

---

## 🚀 Features

- 🏠 **Home Page** – Display all available products.
- 🔍 **Search Products** – Search products by name.
- 📦 **Product Listing** – Display product images, titles, prices, and categories.
- 👁️ **Product Details** – View complete information about individual products.
- ➕ **Add Product** – Add new products using a form.
- ✅ **Form Validation** – Validate required fields before submission.
- 💾 **Local Storage** – Save newly added products in the browser.
- 📱 **Responsive Design** – Compatible with desktop, tablet, and mobile devices.
- ⏳ **Loading State** – Display loading indicators while fetching data.
- ⚠️ **Error Handling** – Show error messages when API requests fail.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| ⚛️ Next.js | React framework |
| ⚛️ React.js | Frontend development |
| 💻 JavaScript | Application functionality |
| 🎨 Bootstrap 5 | Responsive UI design |
| 🌐 DummyJSON API | Product data |
| 💾 Local Storage | Store newly added products |
| 📦 NPM | Package management |
| 🖥️ VS Code | Code editor |

---

## 📋 Requirements

Before running this project, install:

- Node.js
- NPM
- Visual Studio Code
- Web Browser

---

## ⚙️ Installation & Setup

**Step 1: Clone the Repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Open Project Folder**

```bash
cd product-app
```

**Step 3: Install Dependencies**

```bash
npm install
```

**Step 4: Install Bootstrap 5**

```bash
npm install bootstrap
```

**Step 5: Run the Development Server**

```bash
npm run dev
```

**Step 6: Open in Browser**

```text
http://localhost:3000
```

---

## 📂 Project Structure

```text
product-app/
│
├── app/
│   ├── add-product/
│   │   └── page.js
│   │
│   ├── products/
│   │   └── [id]/
│   │       └── page.js
│   │
│   ├── componets/
│   │   ├── Navbar.jsx
│   │   ├── ProductList.jsx
│   │   └── ProductDetails.jsx
│   │
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── public/
│
├── package.json
├── package-lock.json
└── README.md
```

---

## 🌐 API Integration

This project uses the DummyJSON API to fetch and display product information.

**Base URL:**

```text
https://dummyjson.com
```

| Method | API Endpoint | Description |
|---|---|---|
| GET | `/products?limit=0` | Fetch all products |
| GET | `/products/search?q=...` | Search products |
| GET | `/products/{id}` | Get product details |
| POST | `/products/add` | Add a product |

**Example API Request:**

```javascript
fetch("https://dummyjson.com/products?limit=0")
  .then((response) => response.json())
  .then((data) => {
    console.log(data.products);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
```

---

## 📌 Application Routes

| Route | Description |
|---|---|
| `/` | 🏠 Home Page – Product Listing |
| `/add-product` | ➕ Add New Product |
| `/products/[id]` | 👁️ Product Details |

---

## 💾 Data Storage

- Existing products are fetched from the DummyJSON API.
- Newly added products are saved in browser `localStorage`.
- Local products are displayed along with API products.
- Local products remain available in the same browser until local storage is cleared.

**Note:** DummyJSON is a testing API. Its POST endpoint simulates adding a product; it does not permanently save the product on the server. This project uses browser localStorage for newly added products.

---

## 📱 Responsive Design

The application uses Bootstrap 5 responsive classes to support:

- 💻 Desktop
- 📱 Mobile
- 📲 Tablet

---

## ▶️ Available Commands

```bash
npm run dev
```
Start the development server.

```bash
npm run build
```
Build the application for production.

```bash
npm run start
```
Start the production server after building.

```bash
npm run lint
```
Run the project's lint script.

---

## 🔮 Future Improvements

- ✏️ Edit Product
- 🗑️ Delete Product
- 🔐 User Authentication
- 📊 Admin Dashboard
- 🗄️ Database Integration
- ☁️ Cloud Deployment

---

## 👨‍💻 Developer

**Name:** Dhruv Dobariya

**Project:** Product Management Application

**Technology:** Next.js | React.js | JavaScript | Bootstrap 5

---

## ⭐ Support

If you like this project, please give it a ⭐ on GitHub!

**Thank You! ❤️**
