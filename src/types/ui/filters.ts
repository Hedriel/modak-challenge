// UI-specific types for filters and sorting
export type SortOption =
  | "price-asc"
  | "price-desc"
  | "rating-asc"
  | "rating-desc"
  | "none";

export interface FilterOptions {
  categories?: string[];
  search?: string;
  sort?: SortOption;
}
