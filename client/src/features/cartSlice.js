import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { getState, rejectWithValue }) => {
    const { auth } = getState();
    if (!auth.token) return [];
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
        const response = await fetch(`${apiUrl}/api/cart`, {
            headers: { 'Authorization': `Bearer ${auth.token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch cart');
        return await response.json();
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

export const addToCart = createAsyncThunk('cart/add', async (product, { getState, dispatch, rejectWithValue }) => {
    const { auth } = getState();
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
        const response = await fetch(`${apiUrl}/api/cart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${auth.token}`,
            },
            body: JSON.stringify({ product_id: product.id, quantity: 1 }),
        });
        const data = await response.json();
        if (!response.ok) return rejectWithValue(data.error);

        // Refetch cart to sync with backend
        dispatch(fetchCart());
        return data;
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

export const removeFromCart = createAsyncThunk('cart/remove', async (cartItemId, { getState, rejectWithValue }) => {
    const { auth } = getState();
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
        const response = await fetch(`${apiUrl}/api/cart/${cartItemId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${auth.token}` },
        });
        if (!response.ok) throw new Error('Failed to remove from cart');
        return cartItemId;
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.pending, (state) => { state.loading = true; })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                // Cart is refetched via dispatch(fetchCart()) in thunk
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.items = state.items.filter(item => item.id !== action.payload);
            });
    },
});

export default cartSlice.reducer;
