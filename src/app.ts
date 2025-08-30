// App Configuration
import express from 'express';
import cors from 'cors';
import taskRoutes from './features/task/task.module';
import { errorHandler } from './middleware/error-handler.middleware';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/tasks', taskRoutes);
app.use(errorHandler);

export default app;
