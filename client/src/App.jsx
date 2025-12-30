import React, { useEffect } from "react";
import { ShoppingCart, LogOut, User as UserIcon } from "lucide-react";
import ProductDisplayPage from "./components/ProductDisplayPage";
import ProductAddPage from "./components/ProductAddPage";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Cart from "./components/Cart";
import { useSelector, useDispatch } from "react-redux";
import { setPage } from "./features/ui/uiSlice";
import { loadInitialProducts } from "./features/products/productsSlice";
import { logout } from "./features/authSlice";
import { fetchCart } from "./features/cartSlice";
import './App.css';

const App = () => {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.ui.currentPage);
  const { user } = useSelector((state) => state.auth);

  const isAdmin = user && user.role === 'admin';

  const cartItems = useSelector((state) => state.cart.items);
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    dispatch(loadInitialProducts());
    if (user) {
      dispatch(fetchCart());
    }
  }, [dispatch, user]);

  const renderPage = () => {
    switch (currentPage) {
      case "display": return <ProductDisplayPage />;
      case "add": return isAdmin ? <ProductAddPage /> : <ProductDisplayPage />;
      case "login": return <Login />;
      case "signup": return <Signup />;
      case "cart": return <Cart />;
      default: return <ProductDisplayPage />;
    }
  };

  return (
    <div className="app-root">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand" onClick={() => dispatch(setPage("display"))} style={{ cursor: 'pointer' }}>
            <ShoppingCart className="navbar-brand-icon" size={28} />
            <span className="navbar-brand-text">E-Shop</span>
          </div>

          <div className="navbar-buttons">
            <button
              className={`nav-button ${currentPage === "display" ? "nav-button-active" : ""}`}
              onClick={() => dispatch(setPage("display"))}
            >
              Shop
            </button>

            {isAdmin && (
              <button
                className={`nav-button ${currentPage === "add" ? "nav-button-active" : ""}`}
                onClick={() => dispatch(setPage("add"))}
              >
                Manage
              </button>
            )}

            <button
              className={`nav-button cart-nav-btn ${currentPage === "cart" ? "nav-button-active" : ""}`}
              onClick={() => dispatch(setPage("cart"))}
            >
              Cart
              {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
            </button>

            <div className="auth-actions">
              {user ? (
                <div className="user-section">
                  <div className="user-info">
                    <UserIcon size={18} />
                    <span>{user.name}</span>
                    <small style={{ opacity: 0.6, fontSize: '0.7rem' }}>({user.role})</small>
                  </div>
                  <button className="nav-button logout-btn" onClick={() => dispatch(logout())} title="Logout">
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    className={`nav-button ${currentPage === "login" ? "nav-button-active" : ""}`}
                    onClick={() => dispatch(setPage("login"))}
                  >
                    Login
                  </button>
                  <button
                    className="premium-btn"
                    onClick={() => dispatch(setPage("signup"))}
                  >
                    Join
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="container">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
