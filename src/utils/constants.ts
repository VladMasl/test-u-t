
export const ROWS_PER_PAGE_OPTIONS = [5, 10, 25, 50];
export const DEFAULT_ROWS_PER_PAGE = 5;

export type SortField = 'name' | 'createdAt' | 'isWorking' | 'user';
export type SortDirection = 'asc' | 'desc';

export const BASE_COLUMN_IDS = ['id', 'user', 'isWorking', 'createdAt'];
