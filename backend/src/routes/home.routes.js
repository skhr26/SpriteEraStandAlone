import { Router } from 'express';
import {
  getHomeFeed,
  getLeadSection,
  getLatestSection,
  getViralSection,
  getCategoryTrioSection,
  getDharmSection,
  getVisheshSection,
  getEntertainmentSection,
  getCareerSection,
  getLifestyleSection,
  getTechnologySection,
  getAds,
} from '../controllers/home.controller.js';

const router = Router();

router.get('/', getHomeFeed);
router.get('/lead', getLeadSection);
router.get('/latest', getLatestSection);
router.get('/viral', getViralSection);
router.get('/category-trio', getCategoryTrioSection);
router.get('/dharm', getDharmSection);
router.get('/vishesh', getVisheshSection);
router.get('/entertainment', getEntertainmentSection);
router.get('/career', getCareerSection);
router.get('/lifestyle', getLifestyleSection);
router.get('/technology', getTechnologySection);
router.get('/ads', getAds);

export default router;
