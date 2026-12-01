import { Router } from 'express';
import { getArticle } from '../controllers/article.controller.js';

const router = Router();

router.get('/', getArticle);
router.get('/:slug', getArticle);

export default router;
