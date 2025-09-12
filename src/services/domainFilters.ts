import { DomainProduct } from "../types/domain";
import { FilterOptions } from "../types/ui";

/**
 * Filter and sort domain products based on criteria
 * @param products - Array of domain products to filter
 * @param filters - Filter options (excluding search and categories)
 * @returns Filtered and sorted domain product array
 */
export const filterAndSortDomainProducts = (
  products: DomainProduct[],
  filters: Omit<FilterOptions, "search" | "categories">
): DomainProduct[] => {
  let filteredProducts = [...products];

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
