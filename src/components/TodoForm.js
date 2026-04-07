import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../store/todosSlice';
import '../pages/TodoPage.css';

/**
 * TodoForm - Компонент формы для добавления новой задачи
 * 
 * Props:
 *  - onSubmit: коллбэк при отправке формы (не обязателен, используем dispatch)
 */

function TodoForm() {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const dispatch = useDispatch();

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();

    // Валидация
    if (!inputValue.trim()) {
      setError('Задача не может быть пустой');
      return;
    }

    if (inputValue.length > 200) {
      setError('Задача не должна быть длиннее 200 символов');
      return;
    }

    // Добавляем новую задачу через Redux
    dispatch(addTodo(inputValue.trim()));

    // Очищаем поле и ошибку
    setInputValue('');
    setError('');
  };

  // Обработчик изменения поля ввода
  const handleChange = (e) => {
    setInputValue(e.target.value);
    setError('');
  };

  return (
    <div className="todo-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            value={inputValue}
            onChange={handleChange}
            placeholder="Добавьте новую задачу..."
            className="todo-input"
            maxLength="200"
          />
          <button type="submit" className="todo-btn-add">
            Добавить
          </button>
        </div>
        {error && <span className="form-error">{error}</span>}
      </form>
    </div>
  );
}

export default TodoForm;
