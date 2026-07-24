// src/app/modules/blog/blog.interface.ts
import type { Types } from 'mongoose';

// ১. মূল ইন্টারফেস
export type TBlog = {
  title: string;
  content: string;
  author: Types.ObjectId;
  isPublished: boolean;
};

// ২. ব্লগ ক্রিয়েট করার টাইপ (শুধু title ও content দরকার এবং বাধ্যতামূলক)
export type TCreateBlogPayload = Pick<TBlog, 'title' | 'content'>;

// ৩. ব্লগ আপডেট করার টাইপ (শুধু title ও content দরকার কিন্তু ঐচ্ছিক)
export type TUpdateBlogPayload = Partial<TCreateBlogPayload>;

// ৪. ব্লগ গেট/খোঁজার কুয়েরি টাইপ
export type TGetBlogsQuery = {
  search?: string;
  sortBy?: 'createdAt' | 'title';
  sortOrder?: 'asc' | 'desc';
  filter?: string;
};