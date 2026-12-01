import { Router } from 'express';
import { getAurPadhoFeed } from '../controllers/category.controller.js';

const router = Router();

router.get('/aur-padho', getAurPadhoFeed);

export default router;
