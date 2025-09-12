import { DomainProduct, DomainCategory } from "../types/domain";
import { mapProductsToDomain, mapCategoriesToDomain } from "../mappers";
import {
  fetchProductsRaw,
  fetchProductsByCategoryRaw,
  fetchProductsBySearchRaw,
  fetchCategoriesRaw,
} from "./api";

/**
 * Domain service that handles business logic and data transformation
 * Decouples UI from raw API responses using mappers
 */

/**
 * Fetch all products and map to domain models
 * @returns Promise<ProductDomain[]> - Array of domain products
 */
export const fetchProducts = async (): Promise<DomainProduct[]> => {
  const rawProducts = await fetchProductsRaw();
  return mapProductsToDomain(rawProducts);
};

/**
 * Fetch products by category and map to domain models
 * @param category - Category slug
 * @returns Promise<ProductDomain[]> - Array of domain products
 */
export const fetchProductsByCategory = async (
  category: string
): Promise<DomainProduct[]> => {
  const rawProducts = await fetchProductsByCategoryRaw(category);
  return mapProductsToDomain(rawProducts);
};

/**
 * Search products by query and map to domain models
 * @param query - Search query string
 * @returns Promise<ProductDomain[]> - Array of domain products matching the search
 */
export const fetchProductsBySearch = async (
  query: string
): Promise<DomainProduct[]> => {
  const rawProducts = await fetchProductsBySearchRaw(query);
  return mapProductsToDomain(rawProducts);
};

/**
 * Fetch all categories and map to domain models
 * @returns Promise<CategoryDomain[]> - Array of domain categories
 */
export const fetchCategories = async (): Promise<DomainCategory[]> => {
  const rawCategories = await fetchCategoriesRaw();
  return mapCategoriesToDomain(rawCategories);
};
