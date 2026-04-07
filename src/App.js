import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import './App.css';
import './styles/Main.css';

// Компоненты
import Header from './components/Header';
import Hero from './components/Hero';
import Articles from './components/Articles';
import Products from './components/Products';

// Страницы
import Login from './pages/Login';
import Register from './pages/Register';
import TodoPage from './pages/TodoPage';
import ProductDetail from './pages/ProductDetail';
import ProtectedRoute from './pages/ProtectedRoute';

// Utils и Store
import { fetchWithDelay } from './utils/fetchWithDelay';
import { setProducts } from './store/productsSlice';

/**
 * Home - Компонент главной страницы
 * 
 * Отображает:
 *  - Баннер (Hero)
 *  - Статьи
 *  - Список товаров
 */
function Home() {
  const [contents, setContents] = useState(null);
  const [productsList, setProductsList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const [c, p] = await Promise.all([
          fetchWithDelay('/data/contents.json', 800),
          fetchWithDelay('/data/products/list.json', 800),
        ]);
        setContents(c);
        
        // Сохраняем товары в Redux
        if (p.products) {
          dispatch(setProducts(p.products));
          setProductsList(p.products);
        }
      } catch (e) {
        setError(e.message || 'Ошибка загрузки данных');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [dispatch]);

  if (error) {
    return (
      <main className="main-container">
        <p>Ошибка: {error}</p>
      </main>
    );
  }

  return (
    <main className="main-container">
      {loading && <p>Загрузка данных…</p>}
      {contents && <Hero data={contents.hero} />}
      {contents && <Articles articles={contents.articles} />}
      {productsList && <Products list={productsList} />}
    </main>
  );
}

/**
 * App - Главный компонент приложения
 * 
 * Конфигурирует:
 *  - React Router
 *  - Все маршруты приложения
 *  - Защищенные маршруты
 */
function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          {/* Открытые маршруты */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          {/* Защищенные маршруты (только для авторизованных) */}
          <Route
            path="/todos"
            element={
              <ProtectedRoute>
                <TodoPage />
              </ProtectedRoute>
            }
          />

          {/* Маршрут 404 */}
          <Route
            path="*"
            element={
              <main className="main-container">
                <p>Страница не найдена :(</p>
              </main>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
