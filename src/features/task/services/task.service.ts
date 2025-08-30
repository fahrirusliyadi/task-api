// Task Service
import { Task } from '../models/task.model';
import prisma from '../../../utils/prisma';

export const getAllTasks = async (): Promise<Task[]> => {
  return await prisma.task.findMany();
};

export const createNewTask = async (task: Task): Promise<Task> => {
  return await prisma.task.create({
    data: task
  });
};

export const updateExistingTask = async (id: string, updatedTask: Task): Promise<Task | null> => {
  return await prisma.task.update({
    where: { id: parseInt(id) },
    data: updatedTask
  });
};

export const deleteExistingTask = async (id: string): Promise<boolean> => {
  const result = await prisma.task.delete({
    where: { id: parseInt(id) }
  });
  return result !== null;
};