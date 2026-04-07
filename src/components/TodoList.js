import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TodoItem from './TodoItem';
import { clearCompletedTodos } from '../store/todosSlice';
import '../pages/TodoPage.css';

/**
 * TodoList - Компонент списка всех задач
 * 
 * Функционал:
 *  - Получить список задач из Redux
 *  - Отобразить все задачи
 *  - Показать статистику (всего, выполнено, активных)
 *  - Кнопка для удаления всех выполненных задач
 */

function TodoList() {
  const dispatch = useDispatch();

  // Получаем список задач из Redux
  const todos = useSelector((state) => state.todos.items);

  // Вычисляем статистику
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  // Обработчик удаления всех выполненных задач
  const handleClearCompleted = () => {
    if (completedTodos === 0) return;
    
    if (window.confirm(`Вы уверены? Это удалит ${completedTodos} выполненную(ые) задачу(и).`)) {
      dispatch(clearCompletedTodos());
    }
  };

  return (
    <div className="todo-list-container">
      {/* Статистика */}
      <div className="todo-stats">
        <p>
          Всего: <strong>{totalTodos}</strong> | 
          Выполнено: <strong>{completedTodos}</strong> | 
          Активных: <strong>{activeTodos}</strong>
        </p>
      </div>

      {/* Список задач */}
      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">
            Нет задач. Добавьте новую задачу выше!
          </p>
        ) : (
          todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>

      {/* Кнопка удаления выполненных задач */}
      {completedTodos > 0 && (
        <button
          onClick={handleClearCompleted}
          className="todo-btn-clear-completed"
        >
          Удалить все выполненные ({completedTodos})
        </button>
      )}
    </div>
  );
}

export default TodoList;
