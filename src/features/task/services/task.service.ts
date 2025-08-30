import { Task } from '@prisma/client';
import prisma from '../../../utils/prisma';
import { NotFoundError } from '../../../errors/not-found-error';

export const getAllTasks = async (params?: { status?: string; due_date?: string; page?: number; pageSize?: number }): Promise<{ tasks: Task[]; total: number }> => {
  const where: any = {};

  if (params?.status) {
    where.status = params.status;
  }

  if (params?.due_date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (params.due_date) {
      case 'today':
        where.due_date = {
          gte: today.toISOString(),
          lt: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString()
        };
        break;
      case 'tomorrow':
        const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
        where.due_date = {
          gte: tomorrow.toISOString(),
          lt: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000).toISOString()
        };
        break;
      case 'older':
        where.due_date = {
          lt: today.toISOString()
        };
        break;
      default:
        break;
    }
  }

  const skip = params?.page && params?.pageSize ? (params.page - 1) * params.pageSize : 0;
  const take = params?.pageSize || undefined;
  
  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take,
    }),
    prisma.task.count({ where }),
  ]);
  
  return { tasks, total };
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