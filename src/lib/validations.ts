import { z } from 'zod';

// Auth Schemas
export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;

// Project Schemas
export const CreateProjectSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(['planning', 'production', 'post-production', 'completed']).default('planning'),
  thumbnail: z.string().optional(),
});

export const UpdateProjectSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.enum(['planning', 'production', 'post-production', 'completed']).optional(),
  thumbnail: z.string().optional(),
});

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;

// Storyboard Schemas
export const CreateStoryboardSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  order: z.number().default(0),
  imageUrl: z.string().optional(),
  notes: z.string().optional(),
});

export type CreateStoryboardInput = z.infer<typeof CreateStoryboardSchema>;

// Feedback Schemas
export const CreateFeedbackSchema = z.object({
  type: z.enum(['general', 'composition', 'color', 'lighting']).default('general'),
  content: z.string().min(1),
  score: z.number().min(1).max(10).optional(),
});

export type CreateFeedbackInput = z.infer<typeof CreateFeedbackSchema>;

// Comment Schemas
export const CreateCommentSchema = z.object({
  content: z.string().min(1),
  timestamp: z.number().optional(),
});

export type CreateCommentInput = z.infer<typeof CreateCommentSchema>;

// Project Member Schemas
export const AddProjectMemberSchema = z.object({
  userId: z.string(),
  role: z.enum(['viewer', 'editor', 'director']).default('viewer'),
});

export type AddProjectMemberInput = z.infer<typeof AddProjectMemberSchema>;
