import React from 'react';
import { Link } from 'react-router-dom';

function ProductList({ products, filterCategory, setFilterCategory, updateQuantity, deleteProduct, addToCart, total }) {
  const categories = ['All', ...new Set(products.map(product => product.category))];


  const fallbackImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';

  const handleImageError = (e) => {
    e.target.src = fallbackImage;
  };

  // Function to render star rating
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'star filled' : 'star'}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="product-list-container">
      <h2>Our Waffles & Toppings</h2>

      <div className="filter-section">
        <label htmlFor="category-filter">Filter by Category:</label>
        <select
          id="category-filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className={`product-card ${product.quantity < 5 ? 'low-stock' : ''}`}>
            <div className="image-wrap">
              <img
                src={product.image || fallbackImage}
                alt={product.name}
                className="product-image"
                onError={handleImageError}
              />
              {product.quantity < 5 && (
                <span className="low-stock-badge">Low stock</span>
              )}
            </div>
            <h3>{product.name}</h3>
            <p className="category">{product.category}</p>
            {product.description && (
              <p className="short-desc">{product.description.length > 100 ? product.description.slice(0, 100) + '...' : product.description}</p>
            )}
            <p className="price">${product.price.toFixed(2)}</p>
            {product.rating > 0 && (
              <div className="rating">
                Rating: {renderStars(Math.round(product.rating))}
                <span className="rating-number">({product.rating.toFixed(1)})</span>
              </div>
            )}
            <div className="quantity-controls">
              <button onClick={() => updateQuantity(product.id, -1)} disabled={product.quantity === 0}>-</button>
              <span>Qty: {product.quantity}</span>
              <button onClick={() => updateQuantity(product.id, 1)}>+</button>
            </div>
            <p className="subtotal">Subtotal: ${product.subtotal.toFixed(2)}</p>
            <div className="card-actions">
              <Link to={`/product/${product.id}`} className="details-btn">View Details</Link>
              <button onClick={() => addToCart(product.id, 1)} className="add-to-cart-btn" disabled={product.quantity === 0}>Add to Cart</button>
              <button onClick={() => deleteProduct(product.id)} className="delete-btn">Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="total-section">
        <h3>Total Value: ${total.toFixed(2)}</h3>
      </div>
    </div>
  );
}

export default ProductList;