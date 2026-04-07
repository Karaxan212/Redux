import React from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import './TodoPage.css';

/**
 * TodoPage - Страница со списком задач
 * 
 * Структура:
 *  - Заголовок страницы
 *  - TodoForm - форма для добавления новой задачи
 *  - TodoList - список всех задач с возможностью редактирования и удаления
 */

function TodoPage() {
  return (
    <div className="todo-page">
      <div className="todo-container">
        <h1>📝 Мои Задачи</h1>
        <p className="todo-description">
          Управляйте вашими задачами. Добавляйте, редактируйте и отмечайте задачи как выполненные.
        </p>

        <div className="todo-content">
          <TodoForm />
          <TodoList />
        </div>
      </div>
    </div>
  );
}

export default TodoPage;
