// Task Routes
import { Router } from 'express';
import { getTasks, createTask, updateTask, deleteTask, getTask } from '../controllers/task.controller';
import { validateSchema } from '../../../middleware/validation.middleware';
import { taskSchema } from '../schemas/task.schema';

const router = Router();

router.get('/', getTasks);
router.post('/', validateSchema(taskSchema), createTask);
router.put('/:id', validateSchema(taskSchema), updateTask);
router.delete('/:id', deleteTask);
router.get('/:id', getTask);

export default router;