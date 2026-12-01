import { Router } from 'express';
import { getStates, getStateNews } from '../controllers/state.controller.js';

const router = Router();

router.get('/', getStates);
router.get('/:stateId', getStateNews);

export default router;
