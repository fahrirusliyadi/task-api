import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['pending', 'in_progress', 'completed']).default('pending'),
  due_date: z.preprocess((val) => {
    if (typeof val === 'string' || val instanceof Date) return new Date(val);
  }, z.date().optional()),
});

export type TaskSchema = z.infer<typeof taskSchema>;
