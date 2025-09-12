import { useEffect, useState, useMemo, useCallback } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
  fetchProductsBySearch,
} from "../services/domainService";
import { DomainProduct } from "../types/domain";
import { FilterOptions } from "../types/ui";
import { filterAndSortDomainProducts } from "../services/domainFilters";

/**
 * Custom hook for managing products with local filtering, sorting, and search
 *
 * @param filters - Optional filter options (category, search, sort)
 * @returns Object containing products, loading state, and error state
 */
export function useProducts(filters?: FilterOptions) {
  const [allProducts, setAllProducts] = useState<DomainProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial products
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();
      setAllProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading products");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products by category
  const fetchProductsByCategoryAsync = useCallback(async (category: string) => {
    try {
      setLoading(true);
      setError(null);
      const categoryProducts = await fetchProductsByCategory(category);
      setAllProducts(categoryProducts);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error loading category products"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Search products by query
  const fetchProductsBySearchAsync = useCallback(async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const searchProducts = await fetchProductsBySearch(query);
      setAllProducts(searchProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error searching products");
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle data loading based on filters
  useEffect(() => {
    const selectedCategories = filters?.categories;
    const searchQuery = filters?.search?.trim();

    if (selectedCategories && selectedCategories.length > 0) {
      // If there's a category selected, always fetch products for that category
      // Search will be applied locally on these category products
      fetchProductsByCategoryAsync(selectedCategories[0]);
    } else if (searchQuery) {
      // If no category but there's a search query, use search API
      fetchProductsBySearchAsync(searchQuery);
    } else {
      // If no categories and no search, load all products
      loadProducts();
    }
  }, [
    filters?.categories,
    filters?.search,
    fetchProductsByCategoryAsync,
    fetchProductsBySearchAsync,
    loadProducts,
  ]);

  // Apply local search filtering and sorting
  const filteredProducts = useMemo(() => {
    if (!filters) return allProducts;

    const { search, categories, ...otherFilters } = filters;
    let filtered = [...allProducts];

    // Apply category filter as additional safety check
    // Even though API should return correct products, validate with product.category
    if (categories && categories.length > 0) {
      const selectedCategory = categories[0];
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );

      // Apply local search filter ONLY when there's a category selected
      // Only search in product title
      if (search && search.trim()) {
        const searchTerm = search.toLowerCase();
        filtered = filtered.filter((product) =>
          (product.title?.toLowerCase() || "").includes(searchTerm)
        );
      }
    }

    // If no category is selected, allProducts already contains the correct data:
    // - Search results from API (if search query exists)
    // - All products (if no search query)
    // No additional local filtering needed in these cases

    // Apply sorting
    return filterAndSortDomainProducts(filtered, otherFilters);
  }, [allProducts, filters]);

  return {
    products: filteredProducts,
    allProducts,
    loading,
    error,
  };
}
