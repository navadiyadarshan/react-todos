// The first value is what is saved, so changing it would break existing lists.
export const REPEATS = [['none', 'Once'], ['daily', 'Daily'], ['weekly', 'Weekly']];
export const repeatLabel = (repeat) => REPEATS.find(([value]) => value === repeat)?.[1] ?? 'Once';
