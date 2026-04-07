import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { fetchWithDelay } from '../utils/fetchWithDelay';
import './ProductDetail.css';

/**
 * ProductDetail - Страница с деталями товара
 * 
 * Функционал:
 *  - Получить ID товара из URL параметров
 *  - Найти товар в Redux хранилище или загрузить с сервера
 *  - Отобразить полную информацию о товаре
 *  - Кнопка "Назад" для возврата на главную
 */

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Получаем список товаров из Redux
  const products = useSelector((state) => state.products.items);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // Сначала проверяем, есть ли товар в Redux
        const reduxProduct = products.find((p) => p.id === id);
        
        if (reduxProduct) {
          setProduct(reduxProduct);
          return;
        }

        // Если нет, пробуем загрузить с сервера
        const data = await fetchWithDelay(`/data/products/${id}.json`, 800);
        setProduct(data);
      } catch (err) {
        setError(`Товар с ID ${id} не найден`);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id, products]);

  // Показываем состояние загрузки
  if (loading) {
    return (
      <div className="product-detail-container">
        <button onClick={() => navigate('/')} className="back-button">
          ← Назад
        </button>
        <p>Загрузка товара...</p>
      </div>
    );
  }

  // Показываем ошибку если товар не найден
  if (error || !product) {
    return (
      <div className="product-detail-container">
        <button onClick={() => navigate('/')} className="back-button">
          ← Назад
        </button>
        <div className="error-box">
          <p>{error || 'Товар не найден'}</p>
        </div>
      </div>
    );
  }

  // Отображаем деталь товара
  return (
    <div className="product-detail-container">
      {/* Кнопка Назад */}
      <button onClick={() => navigate('/')} className="back-button">
        ← Назад
      </button>

      {/* Деталь товара */}
      <div className="product-detail">
        {/* Изображение товара */}
        {product.image && (
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>
        )}

        {/* Информация о товаре */}
        <div className="product-info">
          <h1>{product.name}</h1>

          {/* ID товара */}
          <p className="product-id">ID: {product.id}</p>

          {/* Цена */}
          {product.price && (
            <div className="product-price">
              <span className="label">Цена:</span>
              <span className="value">{product.price} руб.</span>
            </div>
          )}

          {/* Категория */}
          {product.category && (
            <div className="product-category">
              <span className="label">Категория:</span>
              <span className="value">{product.category}</span>
            </div>
          )}

          {/* Описание */}
          {product.description && (
            <div className="product-description">
              <h3>Описание</h3>
              <p>{product.description}</p>
            </div>
          )}

          {/* Детальная информация */}
          {product.details && (
            <div className="product-details">
              <h3>Характеристики</h3>
              <pre>{JSON.stringify(product.details, null, 2)}</pre>
            </div>
          )}

          {/* Дополнительная информация */}
          {product.info && (
            <div className="product-additional">
              <h3>Информация</h3>
              <p>{product.info}</p>
            </div>
          )}

          {/* Кнопка действия */}
          <div className="product-actions">
            <button className="action-button">
              🛒 Добавить в корзину
            </button>
            <button className="action-button secondary">
              ❤️ В избранное
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
