// Which tasks were ticked on which day: { "2026-12-20": ["task id", …] }.
// It feeds the week and streak on the dashboard and stays on this device.
const KEY = 'todo-history';
const KEEP_DAYS = 60;

export const dayKey = (date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

export const daysAgo = (count, from = new Date()) =>
  new Date(from.getFullYear(), from.getMonth(), from.getDate() - count);

export const loadHistory = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved || typeof saved !== 'object') return {};
    return Object.fromEntries(Object.entries(saved).filter(([, ids]) => Array.isArray(ids)));
  } catch {
    return {};
  }
};

export const recordTick = (id, done) => {
  const history = loadHistory();
  const today = dayKey(new Date());
  const oldest = dayKey(daysAgo(KEEP_DAYS));
  const ids = new Set(history[today]);
  if (done) ids.add(id);
  else ids.delete(id);
  const next = { ...Object.fromEntries(Object.entries(history).filter(([day]) => day >= oldest)), [today]: [...ids] };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is full or blocked. The list itself shows a warning about that.
  }
  return next;
};

const countOn = (history, date) => history[dayKey(date)]?.length ?? 0;

/** The last 7 days, oldest first. */
export const lastWeek = (history, now) =>
  [6, 5, 4, 3, 2, 1, 0].map((n) => {
    const date = daysAgo(n, now);
    return { key: dayKey(date), date, count: countOn(history, date), isToday: n === 0 };
  });

/** Days in a row with something ticked. Today only counts once something is ticked. */
export const streak = (history, now) => {
  let n = countOn(history, now) ? 0 : 1;
  const start = n;
  while (countOn(history, daysAgo(n, now))) n += 1;
  return n - start;
};
