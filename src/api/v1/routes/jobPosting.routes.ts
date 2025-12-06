import { Router } from 'express';
import { JobPostingController } from '../controllers/JobPostingController';
import { asyncHandler } from '../middlewares/asyncHandler';

const router = Router();

/**
 * GET /api/v1/job-postings
 * Get all job postings with pagination
 * Query params: page, pageSize, format
 */
router.get('/', asyncHandler(JobPostingController.getJobPostings));

export default router;



