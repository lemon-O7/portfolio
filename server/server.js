import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { connectDB } from './config/db.js';
import apiRoutes from './routes/api.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);
const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_URL = process.env.CLIENT_URL?.trim() || 'http://localhost:5173';

app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: CLIENT_URL,
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '16kb' }));

app.use('/api', apiRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

await connectDB();

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
