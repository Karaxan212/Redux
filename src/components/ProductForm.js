import React, { useState, useEffect } from 'react';

export default function ProductForm({
  product = null,
  onSubmit,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description || '',
      });
    } else {
      setFormData({
        name: '',
        price: '',
        description: '',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price.trim()) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }
    
    const dataToSubmit = {
      ...formData,
    };
    
    if (product && product.id) {
      dataToSubmit.id = product.id;
    }
    
    onSubmit(dataToSubmit);
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3>{product ? 'Редактировать товар' : 'Добавить новый товар'}</h3>
      
      <div className="form-group">
        <label htmlFor="name">Название *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Название товара"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Цена *</label>
        <input
          type="text"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Например: 1 000₽"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Описание</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Описание товара"
          rows="4"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {product ? 'Сохранить' : 'Добавить'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </form>
  );
}
