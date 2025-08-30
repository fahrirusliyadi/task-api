// Task Service
import { Task } from '../models/task.model';
import prisma from '../../../utils/prisma';
import { NotFoundError } from '../../../utils/not-found-error';

export const getAllTasks = async (): Promise<Task[]> => {
  return await prisma.task.findMany();
};

export const createNewTask = async (task: Task): Promise<Task> => {
  return await prisma.task.create({
    data: task
  });
};

export const updateExistingTask = async (id: string, updatedTask: Task): Promise<Task | null> => {
  const existingTask = await prisma.task.findUnique({
    where: { id: parseInt(id) }
  });

  if (!existingTask) {
    throw new NotFoundError('Task not found');
  }

  return await prisma.task.update({
    where: { id: parseInt(id) },
    data: updatedTask
  });
};

export const deleteExistingTask = async (id: string): Promise<boolean> => {
  const existingTask = await prisma.task.findUnique({
    where: { id: parseInt(id) }
  });

  if (!existingTask) {
    throw new NotFoundError('Task not found');
  }

  await prisma.task.delete({
    where: { id: parseInt(id) }
  });
  return true;
};