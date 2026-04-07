import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import authReducer from './authSlice';
import todosReducer from './todosSlice';
import { authMiddleware } from '../middleware/authMiddleware';

/**
 * Redux Store конфигурация
 * 
 * Reducers:
 *  - products: управление товарами
 *  - auth: управление авторизацией
 *  - todos: управление списком задач
 * 
 * Middleware:
 *  - authMiddleware: обработка событий авторизации
 */

export const store = configureStore({
  reducer: {
    products: productsReducer,
    auth: authReducer,
    todos: todosReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authMiddleware),
});
