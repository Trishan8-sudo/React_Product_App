# E-Commerce Cart Management App

A modern, responsive e-commerce web application built using React and Vite. It provides a comprehensive shopping experience including product browsing, cart management, wishlist functionality, and a streamlined checkout process.

## ✨ Features

- **Product Discovery**: Browse an array of products and view in-depth details on dedicated product pages.
- **Cart Management**: Seamlessly add items to the cart, remove them, or adjust quantities in real-time.
- **Wishlist**: Save your favorite products to your wishlist for quick access later.
- **Checkout Flow**: A structured and simulated checkout sequence.
- **Global State**: Efficient cart and application state management utilizing the React Context API.
- **Animations & UX**: Smooth page transitions and dynamic micro-animations powered by Framer Motion.
- **Real-time Notifications**: Intuitive toast alerts for user actions (like adding items to the cart) built with React Toastify.
- **Responsive Layout**: Designed to look and function perfectly across desktops, tablets, and mobile devices.

## 🛠️ Tech Stack

- **Core**: React 19, Vite
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Animations**: Framer Motion
- **Networking**: Axios
- **UI & Utilities**: React Icons, React Toastify, uuid

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) along with `npm` or `yarn`.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Navigate into the project directory:**
   ```bash
   cd E-Commerce_cart_management_app
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Visit `http://localhost:5173` to see the application in action.

## 📂 Project Structure

```text
src/
├── assets/         # Static assets like images and global stylesheets
├── components/     # Reusable React components (Navbar, Footers, Cards)
├── context/        # React Context providers (e.g., CartContext) for global state
├── hooks/          # Custom React hooks for shared logic
├── pages/          # Top-level page components (Home, Products, Cart, Checkout, Wishlist)
├── services/       # Network request handlers and API configurations
├── utils/          # Miscellaneous utility functions
├── App.jsx         # Root component setting up the router and providers
└── main.jsx        # Application entry point
```

## 📜 Available Scripts

In the project directory, you can run:

- **`npm run dev`**: Runs the app in the development mode using Vite.
- **`npm run build`**: Builds the app for production to the `dist` folder. It correctly bundles React in production mode and optimizes the build for the best performance.
- **`npm run preview`**: Locally preview the production build.
- **`npm run lint`**: Lints the codebase using ESLint.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
