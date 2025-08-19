import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import trendsRoutes from './routes/trends.js';
import projectsRoutes from './routes/projects.js';
import oauthRoutes from './routes/oauth.js';
import publishRoutes from './routes/publish.js';
import scheduler from './services/scheduler.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/trends', trendsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/oauth', oauthRoutes);
app.use('/api/publish', publishRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

// Inicia scheduler
scheduler();
