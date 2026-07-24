// src/app/modules/admin/admin.service.ts
import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { User } from '../user/user.model';
import { BlogService } from '../blog/blog.service';

const blockUser = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }

  if (user.role === 'admin') {
    throw new AppError(httpStatus.FORBIDDEN, 'Admin user cannot be blocked');
  }

  if (user.isBlocked) {
    throw new AppError(httpStatus.BAD_REQUEST, 'User is already blocked');
  }

  user.isBlocked = true;
  await user.save();
};

// নিরাপদ র‍্যাপার ফাংশন ব্যবহার করে ব্লগ ডিলিট মেথড কল
const deleteBlogByAdmin = async (id: string) => {
  return await BlogService.deleteBlogByAdminFromDB(id);
};

export const AdminService = {
  blockUser,
  deleteBlogByAdmin,
};