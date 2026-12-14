import express from 'express';
import notesRoutes from './routes/notesRoutes.js'
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middlewares/rateLimiter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


//middleware
app.use(express.json());

//simple custom middleware
// app.use((req, res, next) => {
//     console.log('We just got a req');
//     console.log('req method is ', req.method);
//     console.log('req url is ', req.url);

//     next();
// })

//rate limiter for too many request
app.use(rateLimiter);

app.use('/api/notes', notesRoutes)


connectDB().then(() => {

    app.listen(PORT, () => {
        console.log(`Server started on PORT: ${PORT}`);
    });
});