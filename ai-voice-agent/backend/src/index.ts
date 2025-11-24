import express from 'express';
import cors from 'cors';
import http from 'http';
import path from 'path';
import { config, validateConfig } from './config/config';
import sessionRoutes from './routes/sessionRoutes';
import scriptRoutes from './routes/scriptRoutes';

validateConfig();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.use('/api/sessions', sessionRoutes);
app.use('/api/scripts', scriptRoutes);
app.use('/recordings', express.static(path.resolve(__dirname, '../../../recordings')));

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

server.listen(config.port, () => {
    console.log(`Server running on ${config.appBaseUrl}`);
});
