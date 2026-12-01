import { Router } from 'express';
import { getNavigation, getSocialRedirectTarget } from '../controllers/navigation.controller.js';

const router = Router();

router.get('/', getNavigation);
router.get('/social/:platform', getSocialRedirectTarget);

export default router;
