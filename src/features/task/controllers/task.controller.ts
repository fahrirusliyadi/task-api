// Task Controller
import { Request, Response } from 'express';
import { getAllTasks, createNewTask, updateExistingTask, deleteExistingTask } from '../services/task.service';
import { Task } from '../models/task.model';

export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await getAllTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).send('Error fetching tasks');
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const task: Task = req.body;
    const newTask = await createNewTask(task);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).send('Error creating task');
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const updatedTask: Task = req.body;
    const task = await updateExistingTask(id, updatedTask);
    if (task) {
      res.json(task);
    } else {
      res.status(404).send('Task not found');
    }
  } catch (error) {
    res.status(500).send('Error updating task');
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const isDeleted = await deleteExistingTask(id);
    if (isDeleted) {
      res.status(204).send();
    } else {
      res.status(404).send('Task not found');
    }
  } catch (error) {
    res.status(500).send('Error deleting task');
  }
};