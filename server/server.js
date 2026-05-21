import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import env from './configs/env.js';

import userRouter from './routes/user.route.js';

const app = express();
const PORT = 3000;

app.set('port', PORT);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));

app.get('/health', (req, res) => {
    res.send('OK');
});

app.use('/user', userRouter);

export default app;
