// Task Controller
import { Request, Response } from 'express';
import { getAllTasks, createNewTask, updateExistingTask, deleteExistingTask } from '../services/task.service';
import { Task } from '../models/task.model';

export const getTasks = (req: Request, res: Response) => {
  const tasks = getAllTasks();
  res.json(tasks);
};

export const createTask = (req: Request, res: Response) => {
  const task: Task = req.body;
  const newTask = createNewTask(task);
  res.status(201).json(newTask);
};

export const updateTask = (req: Request, res: Response) => {
  const id = req.params.id;
  const updatedTask: Task = req.body;
  const task = updateExistingTask(id, updatedTask);
  if (task) {
    res.json(task);
  } else {
    res.status(404).send('Task not found');
  }
};

export const deleteTask = (req: Request, res: Response) => {
  const id = req.params.id;
  const isDeleted = deleteExistingTask(id);
  if (isDeleted) {
    res.status(204).send();
  } else {
    res.status(404).send('Task not found');
  }
};