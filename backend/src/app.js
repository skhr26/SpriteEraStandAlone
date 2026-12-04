import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';
import v1Routes from './routes/index.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigins || "http://localhost:3000/",
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'Navbharat Live REST API',
    version: '1.0.0',
    docs: `${env.apiPrefix}/health`,
  });
});

app.use(env.apiPrefix, v1Routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
