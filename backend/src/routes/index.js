import { Router } from 'express';
import healthRoutes from './health.routes.js';
import pageRoutes from './page.routes.js';
import contentRoutes from './content.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/pages', pageRoutes);
router.use('/content', contentRoutes);

export default router;
