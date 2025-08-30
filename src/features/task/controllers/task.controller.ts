// Task Controller
import { Request, Response } from 'express';
import { NotFoundError } from '../../../errors/not-found-error';
import { getAllTasks, createNewTask, updateExistingTask, deleteExistingTask, getTaskById } from '../services/task.service';
import { Task } from '@prisma/client';
import { asyncHandler } from '../../../utils/async-handler';

export const getTasks = asyncHandler(async (req: Request, res: Response) => {
  const { status, due_date, page, pageSize } = req.query;
  const { tasks, total } = await getAllTasks({
    status: status as string,
    due_date: due_date as string,
    page: page ? parseInt(page as string) : undefined,
    pageSize: pageSize ? parseInt(pageSize as string) : undefined,
  });
  res.json({
    status: 'success',
    message: 'Tasks retrieved successfully',
    data: tasks,
    pagination: {
      total,
      page: page ? parseInt(page as string) : 1,
      pageSize: pageSize ? parseInt(pageSize as string) : total,
    },
  });
});

export const createTask = asyncHandler(async (req: Request, res: Response) => {
  const task: Task = req.body;
  const newTask = await createNewTask(task);
  res.status(201).json({
    status: 'success',
    message: 'Task created successfully',
    data: newTask,
  });
});

export const updateTask = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id;
  const updatedTask: Task = req.body;
  const task = await updateExistingTask(id, updatedTask);
  if (task) {
    res.json({
      status: 'success',
      message: 'Task updated successfully',
      data: task,
    });
  } else {
    throw new NotFoundError('Task not found');
  }
});

export const getTask = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id;
  const task = await getTaskById(id);
  if (task) {
    res.json({
      status: 'success',
      message: 'Task retrieved successfully',
      data: task,
    });
  } else {
    throw new NotFoundError('Task not found');
  }
});

export const deleteTask = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id;
  const isDeleted = await deleteExistingTask(id);
  if (isDeleted) {
    res.status(200).json({
      status: 'success',
      message: 'Task deleted successfully',
      data: null,
    });
  } else {
    throw new NotFoundError('Task not found');
  }
});