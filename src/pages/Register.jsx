import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, clearError } from '../store/authSlice';
import './Auth.css';

/**
 * Register - Компонент страницы регистрации
 * 
 * Функционал:
 *  - Форма регистрации (email, пароль, подтверждение пароля)
 *  - Валидация данных
 *  - Создание нового пользователя через Redux
 *  - Перенаправление на главную страницу после успешной регистрации
 */

function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [validationError, setValidationError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Получаем ошибку и состояние авторизации из Redux
  const authError = useSelector((state) => state.auth.error);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  // Обработчик изменения полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Очищаем ошибку при вводе
    setValidationError('');
    dispatch(clearError());
  };

  // Валидация формы
  const validateForm = () => {
    if (!formData.email.trim()) {
      setValidationError('Email не должен быть пустым');
      return false;
    }

    // Проверка формата email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setValidationError('Введите корректный email');
      return false;
    }

    if (!formData.password) {
      setValidationError('Пароль не должен быть пустым');
      return false;
    }

    if (formData.password.length < 6) {
      setValidationError('Пароль должен содержать минимум 6 символов');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setValidationError('Пароли не совпадают');
      return false;
    }

    return true;
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Отправляем действие регистрации
    dispatch(
      registerUser({
        email: formData.email,
        password: formData.password,
      })
    );
  };

  // Если успешно зарегистрировались, перенаправляем на главную
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Регистрация</h1>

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
              placeholder="Минимум 6 символов"
              className="form-input"
            />
          </div>

          {/* Поле Подтверждение пароля */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Подтвердите пароль:</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Повторите пароль"
              className="form-input"
            />
          </div>

          {/* Вывод ошибок */}
          {validationError && (
            <div className="error-message">{validationError}</div>
          )}
          {authError && (
            <div className="error-message">{authError}</div>
          )}

          {/* Кнопка отправки */}
          <button type="submit" className="auth-button">
            Зарегистрироваться
          </button>
        </form>

        {/* Ссылка на вход */}
        <p className="auth-link">
          Уже есть аккаунт?{' '}
          <a href="/login">Войти</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
