export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  role: UserRole;
  avatar?: string;
  churchId: string;
}

export interface Church {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  subdomain: string;
}

export interface Member {
  id: string;
  churchId: string;
  fullName: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  address?: string;
  city?: string;
  joinDate?: string;
  baptismDate?: string;
  status: MemberStatus;
  categoryId?: string;
  category?: MemberCategory;
  createdAt: string;
}

export interface MemberCategory {
  id: string;
  name: string;
  color?: string;
  description?: string;
}

export interface Song {
  id: string;
  churchId: string;
  title: string;
  artist?: string;
  album?: string;
  duration?: number;
  audioUrl: string;
  lyrics?: string;
  chords?: string;
  thumbnail?: string;
  genre?: string;
  bpm?: number;
  key?: string;
  views: number;
  createdAt: string;
}

export interface Playlist {
  id: string;
  churchId: string;
  name: string;
  description?: string;
  thumbnail?: string;
  isPublic: boolean;
  songs?: Song[];
  createdAt: string;
}

export interface Announcement {
  id: string;
  churchId: string;
  title: string;
  content: string;
  image?: string;
  type?: string;
  priority: number;
  publishDate: string;
  expiryDate?: string;
  isPublished: boolean;
  createdAt: string;
}

export interface Servant {
  id: string;
  churchId: string;
  userId: string;
  user?: User;
  createdAt: string;
}

export interface Service {
  id: string;
  churchId: string;
  name: string;
  description?: string;
  dayOfWeek?: number;
  startTime?: string;
  endTime?: string;
  location?: string;
  isActive: boolean;
}

export interface Donation {
  id: string;
  churchId: string;
  memberId: string;
  member?: Member;
  amount: number;
  currency: string;
  type?: string;
  method?: string;
  reference?: string;
  transactionDate: string;
  notes?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  username: string;
  password: string;
  fullName: string;
  churchName: string;
  churchSubdomain: string;
}

export type UserRole = 'SUPER_ADMIN' | 'CHURCH_ADMIN' | 'PASTOR' | 'WORSHIP_LEADER' | 'MUSICIAN' | 'MULTIMEDIA' | 'MEMBER';
export type MemberStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'VISITING';
