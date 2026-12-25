export type UserRole = 'user' | 'admin';

export type GenerationStatus =
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed';

export type GenerationType =
  | 'text-to-video'
  | 'image-to-video'
  | 'text-to-image'
  | 'image-animation';

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
}

export interface GenerationRequest {
  id: string;
  userId: string;
  type: GenerationType;
  prompt: string;
  status: GenerationStatus;
  createdAt: string;
}

export interface GenerationResult {
  id: string;
  requestId: string;
  status: GenerationStatus;
  outputUrl?: string;
  errorMessage?: string;
}