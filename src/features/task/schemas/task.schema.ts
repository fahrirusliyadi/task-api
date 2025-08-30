import { z } from 'zod';

/**
 * Task Schema
 *
 * This schema defines the validation rules for task data.
 * It includes fields for title, description, status, and due date.
 */
export const taskSchema = z.object({
  /**
   * Title of the task
   * @type {string}
   * @minLength 1
   */
  title: z.string().min(1, 'Title is required'),

  /**
   * Description of the task
   * @type {string}
   * @optional
   */
  description: z.string().optional(),

  /**
   * Status of the task
   * @type {'pending' | 'in_progress' | 'completed'}
   * @default 'pending'
   */
  status: z.enum(['pending', 'in_progress', 'completed']).default('pending'),

  /**
   * Due date of the task
   * @type {Date}
   * @optional
   */
  due_date: z.preprocess((val) => {
    if (typeof val === 'string' || val instanceof Date) return new Date(val);
  }, z.date().optional()),
});

export type TaskSchema = z.infer<typeof taskSchema>;
