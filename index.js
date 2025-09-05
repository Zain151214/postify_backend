import 'dotenv/config';
import express from 'express';
import databaseConnection from './config/DB.js';
import errorMiddleware from './middlewares/errors.js';
import authRoutes from './routes/auth.js';
import postRoutes from './routes/post.js';
import commentRoutes from './routes/comment.js';
import auth from './middlewares/auth.js';
import cors from 'cors';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.use(cors('*'));

app.use('/auth', authRoutes);

app.use(auth);
app.use('/post', postRoutes);
app.use('/comment', commentRoutes);

app.use(errorMiddleware);

app.listen(PORT, () => {
  databaseConnection();
  console.log('Server is running on port >>> ', PORT);
});
