import React from 'react';
import { useParams } from 'react-router-dom';

function ProductDetail({ products, updateQuantity, addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  const fallbackImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';

  const handleImageError = (e) => {
    e.target.src = fallbackImage;
  };

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="product-detail">
      <img
        src={product.image || fallbackImage}
        alt={product.name}
        className="detail-image"
        onError={handleImageError}
      />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p className="category">Category: {product.category}</p>
        <p className="description">{product.description}</p>
        <p className="specifications">Specifications: {product.specifications}</p>
        <p className="rating">Rating: {product.rating}/5</p>
        <p className="price">Price: ${product.price.toFixed(2)}</p>
        <p className="subtotal">Subtotal: ${product.subtotal.toFixed(2)}</p>
        <button onClick={() => addToCart(product.id, 1)} className="add-to-cart-btn" disabled={product.quantity === 0}>Add to Cart</button>

      </div>
    </div>
  );
}

export default ProductDetail;