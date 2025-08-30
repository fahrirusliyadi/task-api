// Task Service
import { Task } from '../models/task.model';

let tasks: Task[] = [];

export const getAllTasks = (): Task[] => {
  return tasks;
};

export const createNewTask = (task: Task): Task => {
  tasks.push(task);
  return task;
};

export const updateExistingTask = (id: string, updatedTask: Task): Task | null => {
  const index = tasks.findIndex(task => task.id === id);
  if (index !== -1) {
    tasks[index] = updatedTask;
    return updatedTask;
  }
  return null;
};

export const deleteExistingTask = (id: string): boolean => {
  const initialLength = tasks.length;
  tasks = tasks.filter(task => task.id !== id);
  return tasks.length !== initialLength;
};