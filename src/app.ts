import express, { Application, Request, Response } from 'express';
import productsRouter from './routes/productsRouter';

const app: Application = express();

// Middleware
app.use(express.json());

// Routes
app.use('/products', productsRouter);

// Default route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Products API'
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

export default app;
