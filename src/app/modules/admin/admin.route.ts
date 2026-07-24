// src/app/modules/admin/admin.route.ts
import express from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { AdminController } from './admin.controller';
import { AdminValidation } from './admin.validation';

const router = express.Router();

router.patch(
  '/users/:userId/block',
  auth('admin'),
  validateRequest(AdminValidation.userIdParamValidationSchema),
  AdminController.blockUser,
);

router.delete(
  '/blogs/:id',
  auth('admin'),
  validateRequest(AdminValidation.blogIdParamValidationSchema),
  AdminController.deleteBlog,
);

export const AdminRoutes = router;
