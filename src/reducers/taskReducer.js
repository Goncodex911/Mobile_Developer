import { today } from '../utils/dateHelper';

export const initialTasks = [
  {
    id: 1,
    title: 'Learn React Native',
    completed: false,
    createdAt: today(),
    date: today(),
  },
  {
    id: 2,
    title: 'Do Homework',
    completed: true,
    createdAt: today(),
    date: today(),
  },
  {
    id: 3,
    title: 'Review Mobile Project',
    completed: false,
    createdAt: today(),
    date: today(),
  },
];

export const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, action.payload];

    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload);

    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case 'EDIT_TASK':
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, ...action.payload.updates }
          : task
      );

    default:
      return state;
  }
};
