import React from "react";
import { Package } from "lucide-react";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

const ProductDisplayPage = () => {
  const products = useSelector((state) => state.products.list);
  const loading = useSelector((state) => state.ui.loading);

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">
            Browse our amazing collection of products
          </p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading products...</p>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  {...p}
                />
              ))}
            </div>

            {products.length === 0 && (
              <div className="empty-state">
                <Package className="empty-icon" />
                <p className="empty-text">
                  No products available. Add some products to get started!
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductDisplayPage;
