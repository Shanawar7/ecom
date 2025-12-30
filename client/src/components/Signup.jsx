import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from '../features/authSlice';
import { setPage } from '../features/ui/uiSlice';

const Signup = () => {
    const [userData, setUserData] = useState({ name: '', email: '', password: '' });
    const { loading, error } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(signupUser(userData)).then((res) => {
            if (res.meta.requestStatus === 'fulfilled') {
                dispatch(setPage('display'));
            }
        });
    };

    return (
        <div className="auth-container">
            <h2>Sign Up</h2>
            {error && <div className="error" style={{ marginBottom: '1.5rem' }}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <input name="name" type="text" placeholder="Full Name" onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                <select name="role" onChange={handleChange} className="auth-select">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
                <button type="submit" className="premium-btn" disabled={loading}>Sign Up</button>
            </form>
            {error && <p className="error">{error}</p>}
            <p onClick={() => dispatch(setPage('login'))}>Already have an account? Login</p>
        </div>
    );
};

export default Signup;
