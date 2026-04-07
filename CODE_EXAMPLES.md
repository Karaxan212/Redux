# 💡 Практические Примеры Кода

Этот файл содержит готовые примеры кода, которые можно копировать и использовать.

---

## 1️⃣ Использование Redux в компонентах

### Пример 1: Компонент с useDispatch (отправка действий)

```javascript
import React from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../store/todosSlice';

// Компонент для добавления новой задачи
export default function AddTodoButton() {
  const dispatch = useDispatch(); // ✅ Инициализируем dispatch
  
  const handleClick = () => {
    // ✅ Отправляем действие в Redux
    dispatch(addTodo('Новая задача'));
  };
  
  return (
    <button onClick={handleClick}>
      + Добавить задачу
    </button>
  );
}
```

### Пример 2: Компонент с useSelector (получение данных)

```javascript
import React from 'react';
import { useSelector } from 'react-redux';

// Компонент для отображения количества задач
export default function TodoCounter() {
  // ✅ Получаем данные из Redux
  const todos = useSelector((state) => state.todos.items);
  const completed = todos.filter(t => t.completed).length;
  
  return (
    <div>
      <p>Всего задач: {todos.length}</p>
      <p>Выполнено: {completed}</p>
    </div>
  );
}
```

### Пример 3: Компонент с useDispatch и useSelector вместе

```javascript
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTodo, deleteTodo } from '../store/todosSlice';

export default function TodoItem({ todoId }) {
  const dispatch = useDispatch();
  
  // ✅ Получаем задачу по ID
  const todo = useSelector((state) =>
    state.todos.items.find(t => t.id === todoId)
  );
  
  if (!todo) return null;
  
  const handleToggle = () => {
    // ✅ Переключаем статус через dispatch
    dispatch(toggleTodo(todoId));
  };
  
  const handleDelete = () => {
    // ✅ Удаляем задачу через dispatch
    dispatch(deleteTodo(todoId));
  };
  
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />
      <span style={{
        textDecoration: todo.completed ? 'line-through' : 'none'
      }}>
        {todo.text}
      </span>
      <button onClick={handleDelete}>Удалить</button>
    </div>
  );
}
```

---

## 2️⃣ Авторизация

### Пример 4: Форма входа с Redux

```javascript
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, clearError } from '../store/authSlice';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // ✅ Получаем состояние авторизации
  const { error, isAuthenticated } = useSelector((state) => state.auth);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // ✅ Отправляем action login
    dispatch(loginUser({
      email: email,
      password: password
    }));
    
    dispatch(clearError());
  };
  
  // ✅ Если успешно вошли, перенаправляем на главную
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
      />
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <button type="submit">Войти</button>
    </form>
  );
}
```

### Пример 5: Проверка авторизации в компоненте

```javascript
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../store/authSlice';

export default function UserProfile() {
  const dispatch = useDispatch();
  
  // ✅ Получаем информацию о пользователе
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <p>Вы не авторизованы</p>;
  }
  
  const handleLogout = () => {
    // ✅ Отправляем action logout
    dispatch(logoutUser());
  };
  
  return (
    <div>
      <h2>Профиль</h2>
      <p>Email: {user?.email}</p>
      <p>ID: {user?.id}</p>
      <button onClick={handleLogout}>Выход</button>
    </div>
  );
}
```

---

## 3️⃣ React Router

### Пример 6: Навигация с Link

```javascript
import React from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav>
      <ul>
        {/* ✅ Link вместо <a href> для SPA */}
        <li><Link to="/">Главная</Link></li>
        <li><Link to="/login">Вход</Link></li>
        <li><Link to="/todos">Задачи</Link></li>
        <li><Link to="/product/1">Товар 1</Link></li>
      </ul>
    </nav>
  );
}
```

### Пример 7: Получение параметров из URL

```javascript
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function ProductPage() {
  // ✅ Получаем параметр id из URL (/product/123)
  const { id } = useParams();
  const navigate = useNavigate();
  
  const handleGoBack = () => {
    // ✅ Программная навигация
    navigate('/');
  };
  
  return (
    <div>
      <h1>Товар #{id}</h1>
      <button onClick={handleGoBack}>Назад</button>
    </div>
  );
}
```

### Пример 8: Защищенный маршрут

```javascript
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

// ✅ Компонент для защиты маршрутов
export default function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  
  // Если не авторизован, перенаправляем на Login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  // Если авторизован, показываем компонент
  return children;
}

// Использование в App.js:
// <Route
//   path="/todos"
//   element={
//     <ProtectedRoute>
//       <TodoPage />
//     </ProtectedRoute>
//   }
// />
```

---

## 4️⃣ Хуки React

### Пример 9: useState + useDispatch

```javascript
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../store/todosSlice';

export default function TodoForm() {
  // ✅ Локальное состояние для поля ввода
  const [inputValue, setInputValue] = useState('');
  
  const dispatch = useDispatch();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (inputValue.trim()) {
      // ✅ Отправляем в Redux
      dispatch(addTodo(inputValue));
      
      // ✅ Очищаем локальное состояние
      setInputValue('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите задачу"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
```

### Пример 10: useSelector с фильтрацией

```javascript
import React from 'react';
import { useSelector } from 'react-redux';

export default function CompletedTodos() {
  // ✅ useSelector с фильтрацией - получи только выполненные задачи
  const completedTodos = useSelector((state) =>
    state.todos.items.filter(todo => todo.completed)
  );
  
  return (
    <div>
      <h2>Выполненные задачи ({completedTodos.length})</h2>
      <ul>
        {completedTodos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Пример 11: useEffect + useDispatch

```javascript
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setProducts } from '../store/productsSlice';

export default function ProductsLoader() {
  const dispatch = useDispatch();
  
  // ✅ useEffect запускается при монтировании компонента
  useEffect(() => {
    // ✅ Загружаем товары и отправляем в Redux
    const loadProducts = async () => {
      const data = await fetch('/data/products/list.json').then(r => r.json());
      dispatch(setProducts(data.products));
    };
    
    loadProducts();
  }, [dispatch]); // ✅ dispatch в зависимостях
  
  return <div>Товары загружены...</div>;
}
```

---

## 5️⃣ Валидация форм

### Пример 12: Валидация email

```javascript
import React, { useState } from 'react';

export default function EmailForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  
  const validateEmail = (value) => {
    // ✅ Простая валидация email
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };
  
  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    // ✅ Проверяем при вводе
    if (value && !validateEmail(value)) {
      setError('Введите корректный email');
    } else {
      setError('');
    }
  };
  
  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Введите email"
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
```

### Пример 13: Валидация пароля

```javascript
import React, { useState } from 'react';

export default function PasswordForm() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const handleVerify = () => {
    // ✅ Проверяем минимальную длину
    if (password.length < 6) {
      setError('Пароль должен быть минимум 6 символов');
      return;
    }
    
    // ✅ Проверяем совпадение
    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }
    
    setError('');
    console.log('✅ Пароль валиден!');
  };
  
  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Пароль"
      />
      <input
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="Подтвердите пароль"
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button onClick={handleVerify}>Проверить</button>
    </div>
  );
}
```

---

## 6️⃣ Сложные примеры

### Пример 14: Компонент с полным функционалом

```javascript
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addTodo, updateTodo, deleteTodo } from '../store/todosSlice';

export default function TodoManager() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // ✅ useSelector - получаем данные из Redux
  const todos = useSelector((state) => state.todos.items);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  
  // ✅ useState - локальное состояние
  const [newTodoText, setNewTodoText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  
  // ✅ Проверяем авторизацию
  if (!isAuthenticated) {
    return <p>Пожалуйста, <a href="/login">войдите</a></p>;
  }
  
  // ✅ Добавить задачу
  const handleAddTodo = () => {
    if (newTodoText.trim()) {
      dispatch(addTodo(newTodoText));
      setNewTodoText('');
    }
  };
  
  // ✅ Начать редактирование
  const handleStartEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };
  
  // ✅ Сохранить редактирование
  const handleSaveEdit = (id) => {
    if (editingText.trim()) {
      dispatch(updateTodo({
        id: id,
        text: editingText
      }));
      setEditingId(null);
      setEditingText('');
    }
  };
  
  // ✅ Удалить задачу
  const handleDeleteTodo = (id) => {
    dispatch(deleteTodo(id));
  };
  
  // ✅ Статистика
  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  };
  
  return (
    <div>
      <h1>Мои задачи</h1>
      
      {/* Статистика */}
      <div style={{ background: '#f0f0f0', padding: '10px', marginBottom: '20px' }}>
        <p>Всего: {stats.total}</p>
        <p>Выполнено: {stats.completed}</p>
        <p>Активных: {stats.active}</p>
      </div>
      
      {/* Форма добавления */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          placeholder="Новая задача..."
        />
        <button onClick={handleAddTodo}>Добавить</button>
      </div>
      
      {/* Список задач */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: '10px' }}>
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button onClick={() => handleSaveEdit(todo.id)}>✓</button>
                <button onClick={() => setEditingId(null)}>✕</button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button onClick={() => handleStartEdit(todo)}>Редактировать</button>
                <button onClick={() => handleDeleteTodo(todo.id)}>Удалить</button>
              </>
            )}
          </li>
        ))}
      </ul>
      
      {todos.length === 0 && <p>Нет задач. Добавьте новую!</p>}
    </div>
  );
}
```

### Пример 15: API вызовы с Redux

```javascript
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setLoading, setError } from '../store/productsSlice';

export default function ProductsWithAPI() {
  const dispatch = useDispatch();
  
  // ✅ Получаем состояние загрузки и ошибки
  const { items, loading, error } = useSelector((state) => state.products);
  
  // ✅ useEffect с зависимостью от dispatch
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        
        // ✅ Загружаем данные
        const response = await fetch('/data/products/list.json');
        const data = await response.json();
        
        // ✅ Отправляем в Redux
        dispatch(setProducts(data.products));
      } catch (err) {
        // ✅ Обрабатываем ошибку
        dispatch(setError(err.message));
      } finally {
        dispatch(setLoading(false));
      }
    };
    
    fetchProducts();
  }, [dispatch]);
  
  // ✅ Показываем состояния загрузки
  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;
  
  // ✅ Отображаем товары
  return (
    <ul>
      {items.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

---

## 7️⃣ Anti-patterns (что НЕ делать)

### ❌ Неправильно: Прямое изменение состояния

```javascript
// ❌ ПЛОХО! Не изменяйте состояние напрямую
const todos = useSelector((state) => state.todos.items);
todos.push({ id: 123, text: 'Новая' }); // ❌ Это не сработает!
```

**✅ Правильно:**
```javascript
const dispatch = useDispatch();
dispatch(addTodo('Новая задача')); // ✅ Используйте dispatch
```

### ❌ Неправильно: useSelector без useDispatch

```javascript
// ❌ ПЛОХО! Получаете данные, но не можете их обновить
const todos = useSelector((state) => state.todos.items);
// Как изменить данные? Непонятно!
```

**✅ Правильно:**
```javascript
const dispatch = useDispatch();
const todos = useSelector((state) => state.todos.items);
// Теперь можем делать обновления
dispatch(addTodo('Новая'));
```

### ❌ Неправильно: useEffect без зависимостей

```javascript
// ❌ ПЛОХО! Запускается при каждом рендере
useEffect(() => {
  console.log('Запустилось!');
}); // ❌ Нет зависимостей!
```

**✅ Правильно:**
```javascript
// ✅ Запускается только при монтировании
useEffect(() => {
  console.log('Запустилось один раз!');
}, []); // ✅ Пустой массив зависимостей
```

### ❌ Неправильно: Использование <a href> вместо Link

```javascript
// ❌ ПЛОХО! Перезагружает всю страницу
<a href="/todos">Мои задачи</a>
```

**✅ Правильно:**
```javascript
// ✅ Переходит без перезагрузки (SPA маршрутизация)
<Link to="/todos">Мои задачи</Link>
```

---

## 🎯 Быстрый старт копировать-вставить

### Быстрый пример TODO компонента

```javascript
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from '../store/todosSlice';

export default function QuickTodoApp() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);
  
  return (
    <div>
      <h1>TODO</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={() => {
        dispatch(addTodo(input));
        setInput('');
      }}>
        Добавить
      </button>
      
      {todos.map(todo => (
        <div key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
          />
          <span>{todo.text}</span>
          <button onClick={() => dispatch(deleteTodo(todo.id))}>✕</button>
        </div>
      ))}
    </div>
  );
}
```

---

## 📚 Полезные ссылки

- [Redux Documentation](https://redux.js.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Hooks Documentation](https://react.dev/reference/react)

---

**Happy Coding! 🚀**
