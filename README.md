# Vibe Commerce - Full Stack E-Commerce Cart

This project is a full-stack mock e-commerce shopping cart application built for the Vibe Commerce screening process. It demonstrates a complete, persistent shopping flow from product-browsing to a mock checkout, with a focus on integrating a React frontend with a Node.js and MongoDB backend.

## 📸 Screenshots
Products Page : 
![Product Listing Page 1](./screenshots/product-page1.png)
![Product Listing Page 2](./screenshots/product-page2.png)

Cart Panel : 
![Cart Panel with Items](./screenshots/cart-panel.png)

Checkout Receipt 
![Checkout Receipt Modal](./screenshots/checkout-receipt.png)

## ✨ Features

* **Product Listing:** Fetches product data from a persistent MongoDB database.
* **Add to Cart:** Adds items to a persistent cart.
* **Update Quantity:** Allows users to increase or decrease item quantities directly from the cart.
* **Remove from Cart:** Removes items from the cart.
* **Persistent Cart:** Cart state is saved in the database, so items remain in the cart even after a page refresh.
* **Mock Checkout:** Simulates a checkout process, generates a receipt, and clears the persistent cart.
* **Toasts/Notifications:** Provides user feedback for actions like "Item Added" or "Checkout Successful."

## 💻 Tech Stack

**Frontend:**
* React
* Vite
* Context API (for global cart state management)
* Shadcn UI (for components like `Sheet` and `Button`)
* Sonner (for toast notifications)
* Axios (for API requests)

**Backend:**
* Node.js
* Express
* MongoDB Atlas (for the database)
* Mongoose (for Object Data Modeling)
* Dotenv (for environment variables)

## 🎬 Demo Video

Here is a 90-second demo of the live application, proving the persistent cart and checkout flow:

[**Watch the Full Demo Here**](https://www.loom.com/share/b6da826219a04cb49c5135f8bca64f29)

## 🚀 Setup and Running

This project is divided into two parts: a `/backend` server and a `/frontend` client.

### 1. Backend Setup

1.  **Navigate to the backend folder:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create your environment file:**
    Create a file named `.env` in the `/backend` root directory and add your MongoDB Atlas connection string:
    ```
    MONGO_URI=your_mongodb_connection_string_here
    ```

4.  **Start the backend server:**
    ```bash
    npm start
    ```
    The server will be running on `http://localhost:5000`.

5.  **Database Seeding (Important!):**
    Before you can see any products, you must seed the database. Once the server is running, send a `POST` request to the following endpoint using a tool like Postman or Insomnia. **This only needs to be done once.**

    * **Method:** `POST`
    * **URL:** `http://localhost:5000/api/products/seed`

### 2. Frontend Setup

1.  **Open a new terminal** and navigate to the frontend folder:
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    ```bash
    npm run dev
    ```

4.  **Open the app:**
    Open `http://localhost:5173` (or the URL shown in your terminal) in your browser.

## 📝 Technical Explanation: Mock User Persistence

To fulfill the "DB persistence (mock user)" requirement, this project implements a persistent cart without a full authentication system.

* **Models:** The backend uses two Mongoose models: `Product` (for the product catalog) and `CartItem` (for the items in the cart).
* **Mock User ID:** A hard-coded constant `MOCK_USER_ID = "mock_user_123"` is used in the `cartController.js`.
* **Scoped Operations:** All database operations for the cart (`find`, `create`, `update`, `delete`) are scoped to this `userId`. This ensures that the cart belongs to a "user," proving the concept of user-specific persistence.
* **Benefit:** This approach successfully demonstrates the *logic* of a multi-user cart system (linking cart items to a specific user ID) without the added complexity of building a full login and registration API, which was outside the scope of the assignment.

## 🌐 API Endpoints

### Product Routes
* `GET /api/products`: Fetches all products from the local MongoDB.
* `POST /api/products/seed`: (One-time use) Populates the database from the Fake Store API.

### Cart Routes
* `GET /api/cart`: Fetches the mock user's cart, with product details populated.
* `POST /api/cart`: Adds a new item to the cart or updates the quantity of an existing item.
* `DELETE /api/cart/:id`: Removes a product from the cart (based on `productId`).
* `PATCH /api/cart`: Updates the quantity of a specific item in the cart.
* `POST /api/checkout`: Simulates checkout, generates a receipt, and clears the mock user's cart from the database.