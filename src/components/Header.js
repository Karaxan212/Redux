import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logoutUser } from '../store/authSlice';
import '../components/Header.css';

/**
 * Header - Компонент заголовка страницы
 * 
 * Функционал:
 *  - Навигация по категориям
 *  - Поиск товаров
 *  - Корзина
 *  - Авторизация/Регистрация
 *  - Профиль пользователя с кнопкой выхода
 *  - Ссылка на страницу с задачами (TODO)
 */

export default function Header() {
  const categories = [
    { href: '#laptops', label: 'Ноутбуки' },
    { href: '#phones', label: 'Смартфоны' },
    { href: '#tv', label: 'Телевизоры' },
    { href: '#audio', label: 'Аудио' },
    { href: '#accessories', label: 'Аксессуары' },
  ];

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Получаем информацию о пользователе из Redux
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const cartCount = 2; // заглушка — позже будет динамический

  // Обработчик выхода
  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="left">
        <Link to="/" className="brand">
          <span className="logo">TS</span>
          <span className="brand-name">TechShop</span>
        </Link>
      </div>

      <div className="center">
        <nav className="nav" aria-label="Категории">
          <ul>
            {categories.map(c => (
              <li key={c.href}><a href={c.href}>{c.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="right">
        <div className="search">
          <input type="search" placeholder="Поиск по товарам, брендам..." aria-label="Поиск" />
        </div>

        {/* Ссылка на страницу с задачами (только для авторизованных) */}
        {isAuthenticated && (
          <Link to="/todos" className="todos-link" title="Мои задачи">
            📝
          </Link>
        )}

        {/* Корзина */}
        <button className="cart" aria-label={`Корзина, ${cartCount} товаров`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 6h15l-1.5 9h-12L6 6z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="10" cy="19" r="1" fill="currentColor"/>
            <circle cx="18" cy="19" r="1" fill="currentColor"/>
          </svg>
          <span className="cart-count">{cartCount}</span>
        </button>

        {/* Авторизация / Профиль */}
        {isAuthenticated ? (
          <div className="user-profile">
            <div className="user-info">
              <span className="user-email">{user?.email}</span>
              <button
                onClick={handleLogout}
                className="logout-btn"
                title="Выйти из аккаунта"
              >
                Выход
              </button>
            </div>
          </div>
        ) : (
          <div className="auth-links">
            <Link to="/login" className="auth-link login-link">
              Вход
            </Link>
            <Link to="/register" className="auth-link register-link">
              Регистрация
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
