// App Configuration
import express from 'express';
import cors from 'cors';
import taskRoutes from './features/task/task.module';
import { errorHandler } from './middleware/error-handler.middleware';
import { requestLogger } from './middleware/request-logger.middleware';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use('/api/tasks', taskRoutes);
app.use(errorHandler);

export default app;
