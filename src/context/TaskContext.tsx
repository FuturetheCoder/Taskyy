import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, TaskStatus, TaskPriority } from '../types/task';

const TASKS_STORAGE_KEY = '@tasks';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  loadTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, task: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextType>({
  tasks: [],
  loading: false,
  error: null,
  loadTasks: async () => {},
  addTask: async () => {},
  updateTask: async () => {},
  deleteTask: async () => {}
});

const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveTasks = async (tasksToSave: Task[]) => {
    try {
      await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasksToSave));
    } catch (err) {
      console.error('Failed to save tasks to storage:', err);
    }
  };

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const storedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
      if (storedTasks) {
        const parsedTasks = JSON.parse(storedTasks).map((task: any) => ({
          ...task,
          dueDate: new Date(task.dueDate),
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt)
        }));
        setTasks(parsedTasks);
      } else {
        setTasks([]);
      }
    } catch (err) {
      setError('Failed to load tasks');
      console.error('Failed to load tasks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = async (newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const now = new Date();
      const createdTask: Task = {
        ...newTask,
        id: generateId(),
        createdAt: now,
        updatedAt: now
      };
      const updatedTasks = [...tasks, createdTask];
      setTasks(updatedTasks);
      await saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to create task');
      console.error('Failed to create task:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id: string, taskUpdate: Partial<Task>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTasks = tasks.map(task => 
        task.id === id ? { ...task, ...taskUpdate, updatedAt: new Date() } : task
      );
      setTasks(updatedTasks);
      await saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to update task');
      console.error('Failed to update task:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTasks = tasks.filter(task => task.id !== id);
      setTasks(updatedTasks);
      await saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to delete task');
      console.error('Failed to delete task:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      loading,
      error,
      loadTasks,
      addTask,
      updateTask,
      deleteTask,
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}; 