import { Router } from 'express';
import healthRoutes from './health.routes.js';
import contentRoutes from './content.routes.js';
import navigationRoutes from './navigation.routes.js';
import notificationRoutes from './notification.routes.js';
import homeRoutes from './home.routes.js';
import stateRoutes from './state.routes.js';
import categoryRoutes from './category.routes.js';
import articleRoutes from './article.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/content', contentRoutes);
router.use('/navigation', navigationRoutes);
router.use('/notifications', notificationRoutes);
router.use('/home', homeRoutes);
router.use('/states', stateRoutes);
router.use('/categories', categoryRoutes);
router.use('/articles', articleRoutes);

export default router;
