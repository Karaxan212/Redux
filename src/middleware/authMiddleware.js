/**
 * authMiddleware - Redux middleware для обработки авторизации
 * 
 * Можно использовать для:
 *  - Логирования действий авторизации
 *  - Синхронизации состояния с localStorage
 *  - Перенаправления на страницу входа
 *  - Обработки ошибок авторизации
 */

export const authMiddleware = (store) => (next) => (action) => {
  // Выполняем действие
  const result = next(action);

  // После выполнения действия проверяем, если это действие авторизации
  if (action.type === 'auth/loginUser' || action.type === 'auth/registerUser') {
    const state = store.getState();
    if (state.auth.isAuthenticated) {
      console.log('✅ Пользователь успешно авторизован:', state.auth.user?.email);
    }
  }

  if (action.type === 'auth/logoutUser') {
    console.log('❌ Пользователь вышел из системы');
  }

  // Возвращаем результат action
  return result;
};
