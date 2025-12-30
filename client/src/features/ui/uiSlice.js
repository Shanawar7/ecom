import { createSlice } from "@reduxjs/toolkit";
import { loadInitialProducts } from "../products/productsSlice";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    currentPage: "display",
    loading: true,
    editingProduct: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setEditingProduct: (state, action) => {
      state.editingProduct = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loadInitialProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadInitialProducts.fulfilled, (state) => {
        state.loading = false;
      });
  },
});

export const { setPage, setEditingProduct } = uiSlice.actions;
export default uiSlice.reducer;
