// Sample lists on the landing and city pages. Each has every kind of repeat,
// so the Repeat dropdown never leaves a list empty.
export const STARTERS = {
  home: {
    label: 'Home',
    tasks: [
      { name: 'Wash the dishes', repeat: 'daily' },
      { name: 'Water the plants', repeat: 'daily' },
      { name: 'Buy groceries', repeat: 'weekly' },
      { name: 'Pay the electricity bill', repeat: 'none' },
    ],
  },
  work: {
    label: 'Work',
    tasks: [
      { name: 'Plan the day', repeat: 'daily' },
      { name: 'Clear the inbox', repeat: 'daily' },
      { name: 'Send the weekly report', repeat: 'weekly' },
      { name: 'Book a meeting room', repeat: 'none' },
    ],
  },
  study: {
    label: 'Study',
    tasks: [
      { name: 'Read for 30 minutes', repeat: 'daily' },
      { name: 'Go over yesterday’s notes', repeat: 'daily' },
      { name: 'Take a practice test', repeat: 'weekly' },
      { name: 'Return library books', repeat: 'none' },
    ],
  },
  health: {
    label: 'Health',
    tasks: [
      { name: 'Drink water before tea', repeat: 'daily' },
      { name: 'Walk for 30 minutes', repeat: 'daily' },
      { name: 'Plan the week’s meals', repeat: 'weekly' },
      { name: 'Book a check-up', repeat: 'none' },
    ],
  },
};
