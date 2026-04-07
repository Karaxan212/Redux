# 📖 Полная Документация: Redux + Авторизация + TODO

Это полное руководство по всему реализованному функционалу проекта.

---

## 📋 Содержание
1. [Авторизация и Регистрация](#авторизация-и-регистрация)
2. [TODO List](#todo-list)
3. [Product Detail Page](#product-detail-page)
4. [useSelector и useDispatch](#useselector-и-usedispatch)
5. [Protected Routes](#protected-routes)
6. [Примеры кода](#примеры-кода)
7. [API Redux слайсов](#api-redux-слайсов)

---

## 🔐 Авторизация и Регистрация

### Структура
```
src/
├── store/
│   └── authSlice.js          # Redux slice для авторизации
├── middleware/
│   └── authMiddleware.js     # Middleware для обработки auth
├── pages/
│   ├── Login.jsx             # Компонент входа
│   ├── Register.jsx          # Компонент регистрации
│   └── ProtectedRoute.jsx    # Защита маршрутов
```

### Как это работает

**1. Регистрация пользователя:**
```javascript
// pages/Register.jsx

import { registerUser, clearError } from '../store/authSlice';

// В компоненте:
const dispatch = useDispatch();
const authError = useSelector((state) => state.auth.error);

// Отправка данных при регистрации
dispatch(registerUser({
  email: 'user@example.com',
  password: 'password123'
}));
```

**2. Вход пользователя:**
```javascript
// pages/Login.jsx

import { loginUser } from '../store/authSlice';

dispatch(loginUser({
  email: 'user@example.com',
  password: 'password123'
}));
```

**3. Выход пользователя:**
```javascript
import { logoutUser } from '../store/authSlice';

dispatch(logoutUser());
```

### Валидация при регистрации

Регистрация имеет встроенную валидацию:
- ✅ Email должен быть валидным (содержать @)
- ✅ Пароль минимум 6 символов
- ✅ Пароли должны совпадать
- ✅ Email не должен быть уже зарегистрирован

### Где хранятся пользователи?

Пользователи сохраняются в **localStorage**:
- `localStorage.getItem('user')` - текущий пользователь
- `localStorage.getItem('users')` - все зарегистрированные пользователи

> ⚠️ **В production**: используйте Backend API с хешированием пароля!

---

## ✅ TODO List

### Структура
```
src/
├── store/
│   └── todosSlice.js         # Redux slice для todos
├── components/
│   ├── TodoForm.js           # Форма добавления задачи
│   ├── TodoItem.js           # Отдельная задача
│   ├── TodoList.js           # Список всех задач
│   └── TodoPage.css          # Стили
└── pages/
    └── TodoPage.jsx          # Страница todos
```

### Функции Redux

**Добавить задачу:**
```javascript
import { addTodo } from '../store/todosSlice';

dispatch(addTodo('Купить продукты'));
// Создаст задачу с ID, текстом, статусом completed=false и временем создания
```

**Получить список задач:**
```javascript
const todos = useSelector((state) => state.todos.items);

// todos.map(todo => ({
//   id: "1712345678900",
//   text: "Купить продукты",
//   completed: false,
//   createdAt: "2024-04-08T10:30:00.000Z"
// }))
```

**Обновить задачу:**
```javascript
dispatch(updateTodo({
  id: '1712345678900',
  text: 'Купить продукты и молоко',  // новый текст (опционально)
  completed: true                      // новый статус (опционально)
}));
```

**Удалить задачу:**
```javascript
dispatch(deleteTodo('1712345678900'));
```

**Переключить статус:**
```javascript
dispatch(toggleTodo('1712345678900')); // completed меняется на противоположное
```

**Удалить все выполненные:**
```javascript
dispatch(clearCompletedTodos()); // Удаляет все задачи где completed=true
```

### Примеры использования в компонентах

**TodoList.js - Получить все задачи:**
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { clearCompletedTodos } from '../store/todosSlice';

function TodoList() {
  const dispatch = useDispatch();
  
  // ✅ useSelector - получить данные из Redux
  const todos = useSelector((state) => state.todos.items);
  
  // Вычисляем статистику
  const completed = todos.filter(t => t.completed).length;
  const active = todos.length - completed;
  
  return (
    <div>
      <p>Всего: {todos.length}</p>
      <p>Выполнено: {completed}</p>
      <p>Активных: {active}</p>
      
      <button onClick={() => dispatch(clearCompletedTodos())}>
        Удалить выполненные
      </button>
    </div>
  );
}
```

**TodoItem.js - Обновить и удалить задачу:**
```javascript
import { updateTodo, deleteTodo, toggleTodo } from '../store/todosSlice';

function TodoItem({ todo }) {
  const dispatch = useDispatch();
  
  const handleToggle = () => {
    // ✅ useDispatch - отправить действие
    dispatch(toggleTodo(todo.id));
  };
  
  const handleDelete = () => {
    if (window.confirm('Удалить?')) {
      dispatch(deleteTodo(todo.id));
    }
  };
  
  const handleSave = (newText) => {
    dispatch(updateTodo({
      id: todo.id,
      text: newText
    }));
  };
  
  return (
    <div>
      <input type="checkbox" checked={todo.completed} onChange={handleToggle} />
      <span>{todo.text}</span>
      <button onClick={handleDelete}>Удалить</button>
    </div>
  );
}
```

---

## 📱 Product Detail Page

### Маршрут
```
/product/:id  → ProductDetail.jsx
```

### Как работает

1. **Получить ID из URL:**
```javascript
import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams(); // например: "1" или "2"
  
  // Теперь можно получить товар от ID
}
```

2. **Найти товар в Redux:**
```javascript
const products = useSelector((state) => state.products.items);
const product = products.find((p) => p.id === id);
```

3. **Загрузить товар с сервера (если не в Redux):**
```javascript
const data = await fetchWithDelay(`/data/products/${id}.json`, 800);
```

### Нажимаете "Подробнее →" в списке товаров
→ переходит на `/product/{id}`
→ видите полные деталі товара
→ нажимаете "← Назад" вернетесь на главную

---

## 🎯 useSelector и useDispatch

### useSelector - Получить данные из Redux

```javascript
import { useSelector } from 'react-redux';

function MyComponent() {
  // ❌ Неправильно:
  // const todos = store.todos.items; // не существует
  
  // ✅ Правильно:
  const todos = useSelector((state) => state.todos.items);
  
  // Получить все товары
  const products = useSelector((state) => state.products.items);
  
  // Получить информацию о пользователе
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const error = useSelector((state) => state.auth.error);
  
  // Можно вычислять производные данные
  const completedTodos = useSelector((state) => 
    state.todos.items.filter(t => t.completed)
  );
  
  return <div>{todos.length} задач</div>;
}
```

**Примеры полезных селекторов:**

```javascript
// 1. Получить текущего пользователя
const user = useSelector((state) => state.auth.user);

// 2. Проверить авторизован ли пользователь
const isAuth = useSelector((state) => state.auth.isAuthenticated);

// 3. Получить ошибку авторизации
const authError = useSelector((state) => state.auth.error);

// 4. Получить все товары
const allProducts = useSelector((state) => state.products.items);

// 5. Получить товар по ID
const productById = (id) => useSelector((state) => 
  state.products.items.find((p) => p.id === id)
);

// 6. Получить статистику todos
const todoStats = useSelector((state) => {
  const items = state.todos.items;
  return {
    total: items.length,
    completed: items.filter(t => t.completed).length,
    active: items.filter(t => !t.completed).length
  };
});
```

### useDispatch - Отправить действие в Redux

```javascript
import { useDispatch } from 'react-redux';
import { 
  registerUser, 
  loginUser, 
  logoutUser 
} from '../store/authSlice';

function MyComponent() {
  const dispatch = useDispatch();
  
  // Регистрация
  const handleRegister = () => {
    dispatch(registerUser({
      email: 'test@mail.com',
      password: 'password'
    }));
  };
  
  // Вход
  const handleLogin = () => {
    dispatch(loginUser({
      email: 'test@mail.com',
      password: 'password'
    }));
  };
  
  // Выход
  const handleLogout = () => {
    dispatch(logoutUser());
  };
}
```

---

## 🔒 Protected Routes

### Что это?

Защищенные маршруты - это маршруты, доступные только авторизованным пользователям.

### Как работает?

```javascript
// App.js

import ProtectedRoute from './pages/ProtectedRoute';
import TodoPage from './pages/TodoPage';

<Routes>
  {/* Открытые маршруты */}
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  
  {/* Защищенные маршруты */}
  <Route
    path="/todos"
    element={
      <ProtectedRoute>
        <TodoPage />
      </ProtectedRoute>
    }
  />
</Routes>
```

### ProtectedRoute.jsx

```javascript
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  // ✅ Проверяем авторизацию через Redux
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  
  // Если не авторизован → перенаправляем на Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // Если авторизован → показываем компонент
  return children;
}
```

---

## 💻 Примеры кода

### Пример 1: Компонент с авторизацией

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';

export default function LoginComponent() {
  const dispatch = useDispatch();
  const { user, error, isAuthenticated } = useSelector((state) => state.auth);
  
  const handleLogin = (email, password) => {
    // useDispatch - отправляем действие
    dispatch(loginUser({ email, password }));
  };
  
  // useSelector - получаем данные
  if (isAuthenticated) {
    return <p>Добро пожаловать, {user.email}!</p>;
  }
  
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      handleLogin('test@mail.com', 'password');
    }}>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Войти</button>
    </form>
  );
}
```

### Пример 2: Компонент TODO с Redux

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from '../store/todosSlice';

export default function TodoApp() {
  const dispatch = useDispatch();
  
  // useSelector - получаем задачи
  const todos = useSelector((state) => state.todos.items);
  
  return (
    <div>
      <button onClick={() => dispatch(addTodo('Новая задача'))}>
        Добавить
      </button>
      
      {todos.map((todo) => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
          />
          <span>{todo.text}</span>
          <button onClick={() => dispatch(deleteTodo(todo.id))}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}
```

### Пример 3: Компонент с деталями товара

```javascript
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProductDetail() {
  const { id } = useParams(); // id из URL
  
  // useSelector - получаем товар из Redux
  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === id)
  );
  
  if (!product) {
    return <p>Товар не найден</p>;
  }
  
  return (
    <div>
      <h1>{product.name}</h1>
      <p>Цена: {product.price}</p>
      <p>Описание: {product.description}</p>
    </div>
  );
}
```

---

## 📚 API Redux слайсов

### authSlice - Авторизация

```javascript
import { registerUser, loginUser, logoutUser, clearError } from '../store/authSlice';

// Регистрация
dispatch(registerUser({
  email: 'user@example.com',
  password: 'password123'
}));

// Вход
dispatch(loginUser({
  email: 'user@example.com',
  password: 'password123'
}));

// Выход
dispatch(logoutUser());

// Очистить ошибку
dispatch(clearError());

// Получить состояние
const auth = useSelector((state) => state.auth);
// {
//   user: { id, email, createdAt } | null,
//   isAuthenticated: boolean,
//   error: string | null,
//   loading: boolean
// }
```

### todosSlice - Список задач

```javascript
import {
  addTodo,
  setTodos,
  updateTodo,
  deleteTodo,
  toggleTodo,
  clearCompletedTodos
} from '../store/todosSlice';

// Добавить
dispatch(addTodo('Текст задачи'));

// Установить список
dispatch(setTodos([{ id, text, completed, createdAt }, ...]));

// Обновить
dispatch(updateTodo({
  id: '123',
  text: 'Новый текст',    // опционально
  completed: true         // опционально
}));

// Удалить
dispatch(deleteTodo('123'));

// Переключить
dispatch(toggleTodo('123'));

// Удалить все выполненные
dispatch(clearCompletedTodos());

// Получить состояние
const todos = useSelector((state) => state.todos);
// {
//   items: [{ id, text, completed, createdAt }, ...],
//   loading: boolean,
//   error: string | null
// }
```

### productsSlice - Товары

```javascript
import {
  setProducts,
  addProduct,
  updateProduct,
  deleteProduct
} from '../store/productsSlice';

// Установить список
dispatch(setProducts([...]));

// Добавить
dispatch(addProduct({
  name: 'Название',
  price: 100,
  description: 'Описание'
}));

// Обновить
dispatch(updateProduct({
  id: '123',
  name: 'Новое название',
  price: 200
}));

// Удалить
dispatch(deleteProduct('123'));

// Получить состояние
const products = useSelector((state) => state.products);
```

---

## 🚀 Как начать?

1. **Откройте приложение:**
   ```bash
   npm start
   ```

2. **Зарегистрируйтесь:**
   - Нажмите "Регистрация" в header
   - Введите email и пароль (минимум 6 символов)
   - Нажмите "Зарегистрироваться"

3. **Откройте TODO:**
   - После входа нажмите 📝 в header
   - Добавьте новую задачу
   - Отмечайте как выполненные
   - Редактируйте или удаляйте

4. **Просмотрите товар:**
   - На главной странице нажмите "Подробнее →"
   - Откроется полная страница товара
   - Нажмите "← Назад" вернуться

5. **Выйдите из аккаунта:**
   - Нажмите "Выход" в header

---

## 📝 Эмуляция Backend'а

Все данные пользователей хранятся в localStorage:
```javascript
localStorage.getItem('users')    // Все пользователи
localStorage.getItem('user')     // Текущий обрав
```

> 🔐 **В production использовать:**
> - API backend с JWT токенами
> - Хеширование паролей (bcrypt, Argon2)
> - HTTPS для безопасной передачи данных
> - Refresh токены для автоматического обновления сессии

---

## 🎓 Ключевые концепции

### Redux
- **Store** - глобальное хранилище состояния
- **Action** - событие, которое нужно обработать
- **Reducer** - функция, которая обрабатывает действие и обновляет состояние
- **Dispatch** - отправить действие в Redux
- **Selector** - получить данные из Redux

### React Router
- **`<Router>`** - оборачивает приложение для включения маршрутизации
- **`<Routes>`** - контейнер для всех маршрутов
- **`<Route>`** - один маршрут (path → component)
- **`<Link>`** - навигация между страницами
- **`useParams()`** - получить параметры из URL

### Hooks
- **`useDispatch()`** - отправить действие в Redux
- **`useSelector()`** - получить данные из Redux
- **`useParams()`** - получить параметры из URL
- **`useNavigate()`** - программная навигация
- **`useState()`** - локальное состояние компонента

---

## 🐛 Debugging

**Посмотреть Redux DevTools:**
```bash
npm install --save-dev @redux-devtools/extension
```

**Установить Redux DevTools Chrome Extension:**
https://chrome.google.com/webstore/detail/redux-devtools/

**Проверить localStorage:**
```javascript
// В браузере Console:
console.log(JSON.parse(localStorage.getItem('users')));
console.log(JSON.parse(localStorage.getItem('user')));
```

---

## ✅ Чек-лист функционала

### Авторизация
- ✅ Регистрация пользователя
- ✅ Вход в аккаунт
- ✅ Выход из аккаунта
- ✅ Валидация email
- ✅ Валидация пароля (минимум 6 символов)
- ✅ Защита маршрутов

### TODO List
- ✅ Создать задачу
- ✅ Читать все задачи
- ✅ Обновить задачу
- ✅ Удалить задачу
- ✅ Переключить статус
- ✅ Удалить все выполненные
- ✅ Статистика (всего, выполнено, активных)

### Товары
- ✅ Список товаров
- ✅ Просмотр деталей товара (/product/:id)
- ✅ Добавить товар (CRUD)
- ✅ Удалить товар (CRUD)
- ✅ Обновить товар (CRUD)

### Архитектура
- ✅ Redux Store с multiple слайсами
- ✅ Redux Middleware
- ✅ React Router
- ✅ Protected Routes
- ✅ useSelector и useDispatch
- ✅ Компонентная архитектура
- ✅ Валидация форм
