import { Router } from 'express';
import {
  getLayoutPage,
  getHomePage,
  getCategoryPage,
  getArticlePage,
  getSocialPage,
} from '../controllers/page.controller.js';

const router = Router();

router.get('/layout', getLayoutPage);
router.get('/home', getHomePage);
router.get('/category', getCategoryPage);
router.get('/category/:slug', getCategoryPage);
router.get('/article', getArticlePage);
router.get('/article/:slug', getArticlePage);
router.get('/social/:platform', getSocialPage);

export default router;
