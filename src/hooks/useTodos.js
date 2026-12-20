import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createTodo, loadTodosFromLocalStorage, resetRepeatTasks, saveTodosToLocalStorage,
} from '../helper';
import { loadHistory, recordTick } from '../lib/history';

/** `todos` is null until the saved list has been read. */
export const useTodos = () => {
  const [todos, setTodos] = useState(null);
  const [history, setHistory] = useState({});
  const [saveFailed, setSaveFailed] = useState(false);
  const current = useRef([]);

  const commit = useCallback((next) => {
    current.current = next;
    setTodos(next);
    setSaveFailed(!saveTodosToLocalStorage(next));
  }, []);

  useEffect(() => {
    const refresh = () => {
      setHistory(loadHistory());
      const saved = loadTodosFromLocalStorage();
      const next = resetRepeatTasks(saved);
      if (next !== saved) commit(next);
      else {
        current.current = saved;
        setTodos(saved);
      }
    };
    const checkDue = () => {
      const next = resetRepeatTasks(current.current);
      if (next !== current.current) commit(next);
    };
    const onStorage = (event) => {
      if (event.key === 'todos' || event.key === 'todo-history' || event.key === null) refresh(); // changed in another tab
    };
    refresh();
    const timer = setInterval(checkDue, 60000);
    document.addEventListener('visibilitychange', checkDue);
    window.addEventListener('storage', onStorage);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', checkDue);
      window.removeEventListener('storage', onStorage);
    };
  }, [commit]);

  const add = (fields) => commit([createTodo(fields), ...current.current]);
  const update = (id, fields) =>
    commit(current.current.map((todo) => (todo.id === id ? { ...todo, ...fields } : todo)));
  const toggle = (todo) => {
    update(todo.id, { completed: !todo.completed });
    setHistory(recordTick(todo.id, !todo.completed));
  };
  const remove = (id) => {
    const index = current.current.findIndex((todo) => todo.id === id);
    const todo = current.current[index];
    commit(current.current.filter((item) => item.id !== id));
    return { todo, index };
  };
  const restore = ({ todo, index }) => {
    const next = [...current.current];
    next.splice(index, 0, todo);
    commit(next);
  };
  const move = (from, to) => {
    if (from === to || to < 0 || to >= current.current.length) return;
    const next = [...current.current];
    const [todo] = next.splice(from, 1);
    next.splice(to, 0, todo);
    commit(next);
  };

  return { todos, history, saveFailed, add, update, toggle, remove, restore, move };
};
