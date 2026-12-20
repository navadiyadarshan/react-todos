const KEY = 'todos';
const DAY = 86400000;
/** How long after being added or reset a repeating task is unticked. */
const RESET_AFTER = { daily: DAY, weekly: 7 * DAY };

/** Returns false when the browser refuses to save (storage full or blocked). */
const saveTodosToLocalStorage = (todos) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(todos));
    return true;
  } catch {
    return false;
  }
};

const loadTodosFromLocalStorage = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const createTodo = ({ name, description = '', repeat }) => ({
  id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
  name: name.trim(),
  description: description.trim(),
  completed: false,
  repeat,
  createdAt: Date.now(),
});

/** Unticks repeating tasks that are due. Returns the same array if none are. */
const resetRepeatTasks = (todos, now = Date.now()) => {
  let changed = false;
  const next = todos.map((todo) => {
    const wait = RESET_AFTER[todo.repeat];
    if (!wait || now - todo.createdAt < wait) return todo;
    changed = true;
    return { ...todo, completed: false, createdAt: now };
  });
  return changed ? next : todos;
};

/** Adds tasks to the saved list, skipping any already there. */
const addToSavedTodos = (items) => {
  const todos = loadTodosFromLocalStorage();
  const names = new Set(todos.map((todo) => todo.name.toLowerCase()));
  const fresh = items.filter((item) => !names.has(item.name.toLowerCase())).map(createTodo);
  const saved = saveTodosToLocalStorage([...fresh, ...todos]);
  return { saved, added: fresh.length };
};

export {
  RESET_AFTER,
  saveTodosToLocalStorage,
  loadTodosFromLocalStorage,
  createTodo,
  resetRepeatTasks,
  addToSavedTodos,
};
