import React from 'react';
import { Link } from 'react-router-dom';

function Header({ cart = [] }) {
  const count = cart.reduce((sum, item) => sum + (item.quantity ?? 1), 0);

  return (
    <header className="header">
      <h1 className="logo">WaffleShop</h1>
      <nav className="nav">
        <Link to="/" className="nav-link">Products</Link>
        <Link to="/cart" className="nav-link cart-link">Cart ({count})</Link>
        <Link to="/add-product" className="nav-link">Add Product</Link>
      </nav>
    </header>
  );
}

export default Header;
