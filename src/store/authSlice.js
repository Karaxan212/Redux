import { createSlice } from '@reduxjs/toolkit';

/**
 * authSlice - Redux Slice для управления состоянием авторизации
 * 
 * Состояние:
 *  - user: объект пользователя или null
 *  - isAuthenticated: булево значение статуса авторизации
 *  - error: сообщение об ошибке
 *  - loading: флаг загрузки
 */

// Получаем пользователя из localStorage при инициализации
const initialUser = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

const initialState = {
  user: initialUser,
  isAuthenticated: !!initialUser,
  error: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Действие для регистрации пользователя
    registerUser: (state, action) => {
      const { email, password } = action.payload;

      // Получаем список зарегистрированных пользователей из localStorage
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');

      // Проверяем, не зарегистрирован ли уже пользователь
      const userExists = existingUsers.some((u) => u.email === email);

      if (userExists) {
        state.error = 'Пользователь с таким email уже зарегистрирован';
        return;
      }

      // Создаем нового пользователя
      const newUser = {
        id: Date.now().toString(),
        email,
        password, // В реальной системе пароль должен быть хеширован!
        createdAt: new Date().toISOString(),
      };

      // Сохраняем пользователя в массив
      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));

      // Логируем пользователя после регистрации
      const userWithoutPassword = { ...newUser };
      delete userWithoutPassword.password;

      state.user = userWithoutPassword;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    },

    // Действие для входа пользователя
    loginUser: (state, action) => {
      const { email, password } = action.payload;

      // Получаем список пользователей из localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');

      // Ищем пользователя по email и пароню
      const user = users.find((u) => u.email === email && u.password === password);

      if (!user) {
        state.error = 'Неверный email или пароль';
        state.isAuthenticated = false;
        return;
      }

      // Логируем пользователя (без пароля)
      const userWithoutPassword = { ...user };
      delete userWithoutPassword.password;

      state.user = userWithoutPassword;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    },

    // Действие для выхода пользователя
    logoutUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('user');
    },

    // Действие для очистки ошибки
    clearError: (state) => {
      state.error = null;
    },

    // Действие для установки loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  registerUser,
  loginUser,
  logoutUser,
  clearError,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;
