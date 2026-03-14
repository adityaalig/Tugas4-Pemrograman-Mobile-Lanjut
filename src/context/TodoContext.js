import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { todoReducer, ACTIONS } from './TodoReducer';

const TodoContext = createContext(null);
const STORAGE_KEY = '@todos_final';

export const TodoProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  useEffect(() => {
    const loadTodos = async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        dispatch({ type: ACTIONS.REORDER_TODO, payload: parsed });
      }
    };
    loadTodos();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((payload) => dispatch({ type: ACTIONS.ADD_TODO, payload }), []);
  const toggleTodo = useCallback((id) => dispatch({ type: ACTIONS.TOGGLE_TODO, id }), []);
  const deleteTodo = useCallback((id) => dispatch({ type: ACTIONS.DELETE_TODO, id }), []);
  const clearDone = useCallback(() => dispatch({ type: ACTIONS.CLEAR_DONE }), []);
  const reorderTodo = useCallback((newTodos) => dispatch({ type: ACTIONS.REORDER_TODO, payload: newTodos }), []);

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo, clearDone, reorderTodo }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodoContext = () => useContext(TodoContext);