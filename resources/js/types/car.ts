export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  color: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  current_page: number;
}

export interface CarPagination {
  data: Car[];
  links: { url: string | null; label: string; active: boolean }[];
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}
