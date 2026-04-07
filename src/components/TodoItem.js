import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo, toggleTodo } from '../store/todosSlice';
import '../pages/TodoPage.css';

/**
 * TodoItem - Компонент отдельной задачи
 * 
 * Props:
 *  - todo: объект задачи { id, text, completed, createdAt }
 * 
 * Функционал:
 *  - Отобразить задачу
 *  - Переключить статус выполнения
 *  - Редактировать текст задачи
 *  - Удалить задачу
 */

function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const dispatch = useDispatch();

  // Переключить статус выполнения задачи
  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  // Удалить задачу
  const handleDelete = () => {
    if (window.confirm('Вы уверены, что хотите удалить эту задачу?')) {
      dispatch(deleteTodo(todo.id));
    }
  };

  // Начать редактирование
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Сохранить редактирование
  const handleSave = () => {
    if (editText.trim()) {
      dispatch(
        updateTodo({
          id: todo.id,
          text: editText.trim(),
        })
      );
      setIsEditing(false);
    }
  };

  // Отменить редактирование
  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Чекбокс для переключения статуса */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="todo-checkbox"
      />

      {/* Текст задачи или поле редактирования */}
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="todo-edit-input"
          maxLength="200"
          autoFocus
        />
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}

      {/* Кнопки действий */}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="todo-btn todo-btn-save"
              title="Сохранить"
            >
              ✓
            </button>
            <button
              onClick={handleCancel}
              className="todo-btn todo-btn-cancel"
              title="Отменить"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleEdit}
              className="todo-btn todo-btn-edit"
              title="Редактировать"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="todo-btn todo-btn-delete"
              title="Удалить"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
