import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, clearError } from '../store/authSlice';
import './Auth.css';

/**
 * Login - Компонент страницы входа
 * 
 * Функционал:
 *  - Форма входа (email, пароль)
 *  - Валидация данных
 *  - Проверка совпадения логина и пароля через Redux
 *  - Перенаправление на главную страницу после успешного входа
 */

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Получаем состояние авторизации из Redux
  const { error, isAuthenticated } = useSelector((state) => state.auth);

  // Обработчик изменения полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Очищаем ошибку при вводе
    dispatch(clearError());
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      return;
    }

    // Отправляем действие входа
    dispatch(
      loginUser({
        email: formData.email,
        password: formData.password,
      })
    );
  };

  // Если пользователь успешно вошел, перенаправляем на главную
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Вход</h1>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Поле Email */}
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              className="form-input"
            />
          </div>

          {/* Поле Пароль */}
          <div className="form-group">
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Введите пароль"
              className="form-input"
            />
          </div>

          {/* Вывод ошибок */}
          {error && (
            <div className="error-message">{error}</div>
          )}

          {/* Кнопка отправки */}
          <button type="submit" className="auth-button">
            Войти
          </button>
        </form>

        {/* Ссылка на регистрацию */}
        <p className="auth-link">
          Нет аккаунта?{' '}
          <a href="/register">Зарегистрироваться</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
