import { Router } from 'express';
import jobPostingRoutes from './jobPosting.routes';

const router = Router();

/**
 * Mount all v1 routes
 */
router.use('/job-postings', jobPostingRoutes);

export default router;



