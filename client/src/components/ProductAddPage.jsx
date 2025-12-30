import React, { useState, useEffect } from "react";
import { Plus, Package, DollarSign, Tag, Save } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, updateProduct } from "../features/products/productsSlice";
import { setPage, setEditingProduct } from "../features/ui/uiSlice";

const ProductAddPage = () => {
  const dispatch = useDispatch();
  const editingProduct = useSelector((state) => state.ui.editingProduct);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
      });
    }
  }, [editingProduct]);

  useEffect(() => {
    const newErrors = {};

    if (formData.name && formData.name.length < 3)
      newErrors.name = "Product name must be at least 3 characters";

    if (formData.price && parseFloat(formData.price) <= 0)
      newErrors.price = "Price must be greater than 0";

    setErrors(newErrors);
  }, [formData]);

  const handleSubmit = () => {
    if (
      formData.name &&
      formData.description &&
      formData.price &&
      Object.keys(errors).length === 0
    ) {
      setIsSubmitting(true);

      setTimeout(() => {
        if (editingProduct) {
          dispatch(
            updateProduct({
              id: editingProduct.id,
              name: formData.name,
              description: formData.description,
              price: parseFloat(formData.price),
            })
          );
          dispatch(setEditingProduct(null)); // Clear editing state
        } else {
          dispatch(
            addProduct({
              name: formData.name,
              description: formData.description,
              price: parseFloat(formData.price),
            })
          );
        }

        dispatch(setPage("display"));
        setFormData({ name: "", description: "", price: "" });
        setIsSubmitting(false);
      }, 500);
    }
  };

  const handleCancel = () => {
    dispatch(setEditingProduct(null));
    dispatch(setPage("display"));
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <div className="page-header">
          <h1 className="page-title">{editingProduct ? "Edit Product" : "Add New Product"}</h1>
          <p className="page-subtitle">
            {editingProduct ? "Update the details of your product" : "Fill in the details to add a new product to your store"}
          </p>
        </div>

        <div className="form-card glass">
          <div className="form-group">
            <label className="form-label">
              <Tag className="form-label-icon" size={18} /> Product Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Galaxy S24 Ultra"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <Package className="form-label-icon" size={18} /> Description
            </label>
            <textarea
              name="description"
              placeholder="Describe the product features..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">
              <DollarSign className="form-label-icon" size={18} /> Price
            </label>
            <input
              type="number"
              name="price"
              placeholder="0.00"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
            />
            {errors.price && <p className="error-text">{errors.price}</p>}
          </div>

          <div className="form-actions" style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              className="icon-btn"
              onClick={handleCancel}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Cancel
            </button>
            <button
              disabled={
                isSubmitting ||
                !formData.name ||
                !formData.description ||
                !formData.price ||
                Object.keys(errors).length > 0
              }
              onClick={handleSubmit}
              className="premium-btn"
              style={{ flex: 2, justifyContent: 'center' }}
            >
              <Save size={18} />
              {isSubmitting ? "Saving..." : (editingProduct ? "Update Product" : "Publish Product")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductAddPage;
