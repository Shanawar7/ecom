import React from 'react';
import { ShoppingCart, Package, Trash2, Edit } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct } from '../features/products/productsSlice';
import { setPage, setEditingProduct } from '../features/ui/uiSlice';
import { addToCart } from '../features/cartSlice';

const ProductCard = (product) => {
  const { id, name, description, price } = product;
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const isAdmin = user && user.role === 'admin';

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleEdit = () => {
    dispatch(setEditingProduct(product));
    dispatch(setPage('add'));
  };

  const handleAddToCart = () => {
    if (!user) {
      alert('Please login to add items to cart');
      dispatch(setPage('login'));
      return;
    }
    dispatch(addToCart({ id, name, price })).then((res) => {
      if (res.meta.requestStatus === 'fulfilled') {
        alert('Added to cart!');
      }
    });
  };

  return (
    <div className="product-card glass">
      <div className="product-image">
        <Package className="product-image-icon" />
      </div>
      <div className="product-content">
        <h3 className="product-name">{name}</h3>
        <p className="product-description">{description}</p>
        <div className="product-footer">
          <span className="product-price">${price}</span>
          <div className="product-actions">
            {isAdmin && (
              <>
                <button className="icon-btn edit-btn" onClick={handleEdit} title="Edit">
                  <Edit size={18} />
                </button>
                <button className="icon-btn delete-btn" onClick={handleDelete} title="Delete">
                  <Trash2 size={18} />
                </button>
              </>
            )}
            <button className="add-to-cart-btn premium-btn" onClick={handleAddToCart}>
              <ShoppingCart className="cart-icon" size={18} />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
