import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';
import { taskReducer, initialTasks } from '../reducers/taskReducer';
import { useAuth } from './AuthContext';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
  const { currentStudent } = useAuth();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    setCurrentUser(currentStudent);
  }, [currentStudent]);

  const addTask = (task) => {
    dispatch({ type: 'ADD_TASK', payload: task });
  };

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const toggleTask = (id) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };

  const editTask = (id, updates) => {
    dispatch({ type: 'EDIT_TASK', payload: { id, updates } });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        dispatch,
        addTask,
        deleteTask,
        toggleTask,
        editTask,
        currentUser,
        setCurrentUser,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};
