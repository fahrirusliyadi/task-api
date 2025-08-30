// App Configuration
import express from 'express';
import taskRoutes from './features/task/task.module';

const app = express();

app.use(express.json());
app.use('/api/tasks', taskRoutes);

export default app;