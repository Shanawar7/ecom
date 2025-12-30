import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../features/authSlice';
import { setPage } from '../features/ui/uiSlice';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const { loading, error } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(credentials)).then((res) => {
            if (res.meta.requestStatus === 'fulfilled') {
                dispatch(setPage('display'));
            }
        });
    };

    return (
        <div className="auth-container glass">
            <h2>Welcome Back</h2>
            {error && <div className="error" style={{ marginBottom: '1.5rem' }}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <input name="email" type="email" placeholder="Email Address" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                <button type="submit" className="premium-btn" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login to E-Shop'}
                </button>
            </form>
            {error && <p className="error">{error}</p>}
            <p onClick={() => dispatch(setPage('signup'))}>New here? Create an account</p>
        </div>
    );
};

export default Login;
