// Common Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, any> | PaginationMeta;
  errors?: ValidationError[];
  statusCode?: number;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Book Types
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
  isbn: string;
  stock: number;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBookDto {
  title: string;
  author: string;
  year: number;
  genre: string;
  isbn: string;
  stock: number;
  price: number;
}

export interface UpdateBookDto extends Partial<CreateBookDto> {}

export interface BookFilterOptions {
  search?: string;
  min_year?: number;
  max_year?: number;
  genre?: string;
  min_price?: number;
  max_price?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// Member Types
export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  membershipDate: string;
  active: boolean;
  borrowedBooks: number[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMemberDto {
  name: string;
  email: string;
  phone: string;
  address: string;
  membershipDate?: string;
}

export interface UpdateMemberDto extends Partial<CreateMemberDto> {
  active?: boolean;
  borrowedBooks?: number[];
}

export interface MemberFilterOptions {
  search?: string;
  active_only?: boolean;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}