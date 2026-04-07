import { createSlice } from '@reduxjs/toolkit';

/**
 * todosSlice - Redux Slice для управления Todo списком
 * 
 * Состояние:
 *  - items: массив задач
 *  - loading: флаг загрузки
 *  - error: сообщение об ошибке
 */

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Добавить новую задачу
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        text: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.items.push(newTodo);
      state.error = null;
    },

    // Получить все задачи
    setTodos: (state, action) => {
      state.items = action.payload;
      state.error = null;
    },

    // Обновить задачу
    updateTodo: (state, action) => {
      const { id, text, completed } = action.payload;
      const index = state.items.findIndex((todo) => todo.id === id);
      
      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          text: text !== undefined ? text : state.items[index].text,
          completed: completed !== undefined ? completed : state.items[index].completed,
        };
        state.error = null;
      }
    },

    // Удалить задачу
    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
      state.error = null;
    },

    // Переключить статус выполнения задачи
    toggleTodo: (state, action) => {
      const index = state.items.findIndex((todo) => todo.id === action.payload);
      
      if (index !== -1) {
        state.items[index].completed = !state.items[index].completed;
        state.error = null;
      }
    },

    // Удалить все выполненные задачи
    clearCompletedTodos: (state) => {
      state.items = state.items.filter((todo) => !todo.completed);
      state.error = null;
    },

    // Установить флаг загрузки
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Установить ошибку
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  addTodo,
  setTodos,
  updateTodo,
  deleteTodo,
  toggleTodo,
  clearCompletedTodos,
  setLoading,
  setError,
} = todosSlice.actions;

export default todosSlice.reducer;
