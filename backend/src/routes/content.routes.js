import { Router } from 'express';
import {
  listCategories,
  getContentByCategoryQuery,
  getSingleCategoryContent,
} from '../controllers/content.controller.js';

const router = Router();

router.get('/', getContentByCategoryQuery);
router.get('/categories', listCategories);
router.get('/:category', getSingleCategoryContent);

export default router;
