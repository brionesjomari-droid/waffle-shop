import React, { useState } from 'react';
import CartNav from './CartNav';
import { useNotify } from './NotificationProvider';

function AddProduct({ addProduct, cart }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [rating, setRating] = useState('0');
  const { notify } = useNotify() ?? {};

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price || !category.trim()) {
      alert('Please provide a product name, price, and category.');
      return;
    }

    const rawImage = (image || '').trim();
    const defaultImage = 'https://via.placeholder.com/300x200?text=Product';
    const imageUrl = rawImage
      ? (rawImage.match(/^(https?:\/\/|data:)/i) ? rawImage : `https://${rawImage}`)
      : defaultImage;

    const newProduct = {
      name: name.trim(),
      price: parseFloat(price),
      quantity: parseInt(quantity) || 1,
      image: imageUrl,
      description: description.trim(),
      category: category.trim(),
      specifications: '',
      rating: parseFloat(rating) || 0,
      subtotal: parseFloat(price) * (parseInt(quantity) || 1),
    };

    addProduct(newProduct);
    if (notify) {
      notify(`${newProduct.name} added successfully!`, 'success');
    }
    setName(''); setPrice(''); setQuantity('1'); setImage(''); setDescription(''); setCategory(''); setRating('0');
  };

  return (
    <div className="add-product-page">
      <CartNav cart={cart} />
      <div className="add-product-container">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit} className="add-product-form">
          <div className="form-group">
            <label>Product Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Chocolate Waffle" />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., 9.99" />
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} min="0" />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Waffles, Toppings" />
          </div>

          <div className="form-group">
            <label>Description (optional)</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description of the product" />
          </div>

          <div className="form-group">
            <label>Image URL (optional)</label>
            <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://example.com/img.jpg" />
          </div>

          <div className="form-group">
            <label>Rating (optional)</label>
            <input type="number" step="0.1" min="0" max="5" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="e.g., 4.5" />
          </div>

          <button type="submit" className="submit-btn">Add Product</button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;