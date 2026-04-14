import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import * as userController from '../controllers/userController.js';

const router = Router();

router.get('/me', requireAuth, asyncHandler(userController.me));
router.get('/admin', requireAuth, requireRole('admin'), asyncHandler(userController.adminOnly));

export default router;

