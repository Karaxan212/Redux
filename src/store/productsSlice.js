import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      // Добавляем новые поля к существующим товарам
      state.items = action.payload.map(product => ({
        ...product,
        likes: product.likes || 0,
        isFavorite: product.isFavorite || false,
        rating: product.rating || [],
      }));
      state.error = null;
    },
    addProduct: (state, action) => {
      const newProduct = {
        ...action.payload,
        id: Date.now().toString(),
        likes: 0,
        isFavorite: false,
        rating: [],
      };
      state.items.push(newProduct);
      state.error = null;
    },
    updateProduct: (state, action) => {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        state.error = null;
      }
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
      state.error = null;
    },
    // Новый reducer для лайков
    addLike: (state, action) => {
      const product = state.items.find((p) => p.id === action.payload);
      if (product) {
        product.likes += 1;
      }
    },
    // Новый reducer для избранного
    toggleFavorite: (state, action) => {
      const product = state.items.find((p) => p.id === action.payload);
      if (product) {
        product.isFavorite = !product.isFavorite;
      }
    },
    // Новый reducer для рейтинга
    addRating: (state, action) => {
      const { id, rating } = action.payload;
      const product = state.items.find((p) => p.id === id);
      if (product && rating >= 1 && rating <= 5) {
        product.rating.push(rating);
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  addLike,
  toggleFavorite,
  addRating,
  setLoading,
  setError,
} = productsSlice.actions;

export default productsSlice.reducer;
