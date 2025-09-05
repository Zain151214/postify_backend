import { Router } from 'express';
import { login, signup } from '../controller/auth.js';
const router = Router();

router.post('/login', login);
router.post('/signup', signup);

export default router;
