import { Router } from 'express';
import {
  allPosts,
  createPost,
  weeklyPosts,
  topAuthors,
  topPosts,
} from '../controller/posts.js';
const router = Router();

router.get('/', allPosts);
router.post('/create', createPost);
router.get('/authors', topAuthors);
router.get('/topPosts', topPosts);
router.get('/recentPosts', weeklyPosts);

export default router;
