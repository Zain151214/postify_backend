import { Router } from 'express';
import { addComment } from '../controller/comments.js';
const router = Router();

router.post('/', addComment);

export default router;
