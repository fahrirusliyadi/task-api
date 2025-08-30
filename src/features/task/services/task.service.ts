import { Task } from '@prisma/client';
import prisma from '../../../utils/prisma';
import { NotFoundError } from '../../../errors/not-found-error';

export const getAllTasks = async (): Promise<Task[]> => {
  return await prisma.task.findMany();
};

export const createNewTask = async (task: Task): Promise<Task> => {
  return await prisma.task.create({
    data: {
      ...task,
      due_date: task.due_date ? new Date(task.due_date).toISOString() : null
    }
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
    data: {
      ...updatedTask,
      due_date: updatedTask.due_date ? new Date(updatedTask.due_date).toISOString() : null
    }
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

export const getTaskById = async (id: string): Promise<Task | null> => {
  return await prisma.task.findUnique({
    where: { id: parseInt(id) }
  });
};