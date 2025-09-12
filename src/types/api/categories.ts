// API response types for categories
export interface ApiCategory {
  slug: string;
  name: string;
  url: string;
}

export interface ApiCategoriesResponse {
  name: string[];
}
