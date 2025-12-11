import React, { useState } from 'react';
import './App.css';
import UserProfile from './components/UserProfile';
import ProductCard from './components/ProductCard'; // Import komponen ProductCard

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const userData = {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "/vite.svg", 
    joinDate: "2023-01-15"
  };

  // Data untuk Latihan Mandiri: ProductCard
  const products = [
    { id: 1, name: "Laptop Gaming AORUS", price: 18500000, isAvailable: true },
    { id: 2, name: "Keyboard Mekanik RGB", price: 1200000, isAvailable: true },
    { id: 3, name: "Mouse Wireless Logitech", price: 450000, isAvailable: false },
    { id: 4, name: "Monitor 27 Inch 144Hz", price: 3800000, isAvailable: true },
  ];

  return (
    <div className="App">
      <h1>Demo JSX dan Rendering</h1>

      {/* Bagian Demo User Profile (dari Langkah 6) */}
      <section className="demo-section mb-8 p-6 bg-white shadow-lg rounded-lg">
        <h2>Demo User Profile & Conditional Styling</h2>
        <button 
          onClick={() => setIsLoggedIn(!isLoggedIn)} 
          className="toggle-button" // Menggunakan class CSS dari App.css
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
        <UserProfile user={userData} isLoggedIn={isLoggedIn} />
        <div style={{
          padding: '20px',
          margin: '20px 0 0',
          backgroundColor: isLoggedIn ? '#d4edda' : '#f8d7da', 
          border: `2px solid ${isLoggedIn ? '#c3e6cb' : '#f5c6cb'}`,
          borderRadius: '8px',
          color: isLoggedIn ? '#155724' : '#721c24'
        }}>
          Status Login: {isLoggedIn ? 'Berhasil login' : 'Belum login'}
        </div>
      </section>

      {/* Bagian Latihan Mandiri: ProductCard */}
      <section className="product-section mt-8 p-6 bg-gray-50 shadow-lg rounded-lg">
        <h2>Latihan Mandiri: Product Card</h2>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id}
              name={product.name}
              price={product.price}
              isAvailable={product.isAvailable}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
