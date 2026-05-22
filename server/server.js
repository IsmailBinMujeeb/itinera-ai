import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import env from './configs/env.js';

import userRouter from './routes/user.route.js';
import tripRouter from './routes/trip.route.js';

const app = express();
const PORT = env.PORT || 3000;

app.set('port', PORT);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));

app.get('/health', (req, res) => {
    res.send('OK');
});

app.use('/user', userRouter);
app.use('/trip', tripRouter);
app.get('/api/travel-image', async (req, res) => {
    try {
        const response = await axios.get('https://api.unsplash.com/photos/random', {
            params: { query: 'travel', orientation: 'landscape' },
            headers: {
                Authorization: `Client-ID rTECzEvkC6R61LLC4xu98aNwjJQidFtCKOirHhlbo5A`, //
            },
        });
        res.json(response.data.urls.regular);
    } catch (error) {
        res.status(500).send('Error fetching image');
    }
});

export default app;
