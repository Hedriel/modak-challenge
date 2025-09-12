import axios from "axios";
import { API_CONFIG } from "../constants";

// API Configuration
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
});

// Import types from centralized location
import { ApiProduct, ApiCategory } from "../types/api";

// API Functions
/**
 * Fetch all product categories
 * @returns Promise<ApiCategory[]> - Array of categories (raw API response)
 */
// Generic API call wrapper for better error handling and DRY principle
const apiCall = async <T>(
  endpoint: string,
  errorMessage: string
): Promise<T> => {
  try {
    const { data } = await api.get<T>(endpoint);
    return data;
  } catch (error) {
    console.error(`Error ${errorMessage.toLowerCase()}:`, error);
    throw new Error(errorMessage);
  }
};

export const fetchCategoriesRaw = async (): Promise<ApiCategory[]> => {
  return apiCall<ApiCategory[]>(
    "/products/categories",
    "Failed to fetch categories"
  );
};

/**
 * Fetch all products
 * @returns Promise<ApiProduct[]> - Array of products (raw API response)
 */
export const fetchProductsRaw = async (): Promise<ApiProduct[]> => {
  const data = await apiCall<{ products: ApiProduct[] }>(
    "/products",
    "Failed to fetch products"
  );
  return data.products;
};

/**
 * Search products by query
 * @param query - Search query string
 * @returns Promise<ApiProduct[]> - Array of matching products (raw API response)
 */
export const fetchProductsBySearchRaw = async (
  query: string
): Promise<ApiProduct[]> => {
  const data = await apiCall<{ products: ApiProduct[] }>(
    `/products/search?q=${encodeURIComponent(query)}`,
    "Failed to search products"
  );
  return data.products;
};

/**
 * Fetch products by category
 * @param category - Category name
 * @returns Promise<ApiProduct[]> - Array of products in the category (raw API response)
 */
export const fetchProductsByCategoryRaw = async (
  category: string
): Promise<ApiProduct[]> => {
  const data = await apiCall<{ products: ApiProduct[] }>(
    `/products/category/${encodeURIComponent(category)}`,
    "Failed to fetch products by category"
  );
  return data.products;
};

/**
 * Filter and sort products based on criteria
 * @param products - Array of products to filter
 * @param filters - Filter options (excluding search)
 * @returns Filtered and sorted product array
 */
export const filterAndSortProducts = (
  products: ApiProduct[],
  filters: Omit<import("../types/ui").FilterOptions, "search">
): ApiProduct[] => {
  let filteredProducts = [...products];

  // Filter by categories
  if (filters.categories && filters.categories.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      filters.categories!.some(
        (category) =>
          (product.category?.toLowerCase() || "") === category.toLowerCase()
      )
    );
  }

  // Sort products
  if (filters.sort && filters.sort !== "none") {
    filteredProducts.sort((a, b) => {
      switch (filters.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating-asc":
          return a.rating - b.rating;
        case "rating-desc":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
  }

  return filteredProducts;
};
