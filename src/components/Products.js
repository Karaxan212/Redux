import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  setProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../store/productsSlice';
import { fetchWithDelay } from '../utils/fetchWithDelay';
import ProductForm from './ProductForm';

export default function Products({ list }) {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);

  const [selectedId, setSelectedId] = useState(null);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Initialize products from props
  useEffect(() => {
    if (list && list.length > 0) {
      dispatch(setProducts(list));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  async function openDetail(id) {
    setSelectedId(id);
    setDetail(null);
    setError(null);
    setLoading(true);
    try {
      const d = await fetchWithDelay(`/data/products/${id}.json`, 700);
      setDetail(d);
    } catch (e) {
      setError(e.message || 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  }

  const handleAddProduct = (formData) => {
    dispatch(addProduct(formData));
    setShowForm(false);
    alert('Товар успешно добавлен!');
  };

  const handleUpdateProduct = (formData) => {
    dispatch(updateProduct(formData));
    setShowForm(false);
    setEditingProduct(null);
    setDetail(null);
    alert('Товар успешно обновлён!');
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
      dispatch(deleteProduct(id));
      if (selectedId === id) {
        setSelectedId(null);
        setDetail(null);
      }
      alert('Товар успешно удалён!');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingProduct) {
      handleUpdateProduct(formData);
    } else {
      handleAddProduct(formData);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const currentProduct = products.find((p) => p.id === selectedId);

  return (
    <section className="products">
      <h2>Товары</h2>

      {products.length > 0 && (
        <div className="products-summary">
          <h3>Добавленные товары</h3>
          <ul className="products-summary-list">
            {products.map((p) => (
              <li key={p.id}>
                {p.name} — {p.price}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        className="btn btn-primary"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Скрыть форму' : '+ Добавить товар'}
      </button>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleFormSubmit}
          onCancel={handleCancelForm}
        />
      )}

      <div className="products-grid">
        <ul className="product-list">
          {products.map((p) => (
            <li key={p.id} className="product-item">
              <button
                className="product-name-btn"
                onClick={() => openDetail(p.id)}
              >
                {p.name} — {p.price}
              </button>
              <div className="product-actions">
                <Link
                  to={`/product/${p.id}`}
                  className="btn btn-small btn-view"
                  title="Просмотреть полные детали товара"
                >
                  Подробнее →
                </Link>
                <button
                  className="btn btn-small btn-edit"
                  onClick={() => handleEditProduct(p)}
                >
                  Редактировать
                </button>
                <button
                  className="btn btn-small btn-delete"
                  onClick={() => handleDeleteProduct(p.id)}
                >
                  Удалить
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="product-detail">
          {loading && <p>Загрузка подробностей…</p>}
          {error && <p>Ошибка: {error}</p>}
          {currentProduct && detail && (
            <article>
              <h3>{detail.name}</h3>
              <p>
                <strong>Цена:</strong> {detail.price}
              </p>
              <p>{detail.description}</p>
              {detail.specs && (
                <ul>
                  {Object.entries(detail.specs).map(([k, v]) => (
                    <li key={k}>
                      {k}: {v}
                    </li>
                  ))}
                </ul>
              )}
              <div className="detail-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => handleEditProduct(currentProduct)}
                >
                  Редактировать
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDeleteProduct(currentProduct.id)}
                >
                  Удалить
                </button>
              </div>
            </article>
          )}
          {!loading && !detail && selectedId && (
            <p>Загрузка подробностей…</p>
          )}
          {!loading && !detail && !selectedId && (
            <p>Выберите товар, чтобы увидеть детали.</p>
          )}
        </div>
      </div>
    </section>
  );
}

