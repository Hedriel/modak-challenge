import { ApiProduct } from "../types/api";
import { DomainProduct } from "../types/domain";

/**
 * Maps API Product response to Domain Product model
 * Transforms and sanitizes data from API to domain requirements
 */
export const mapProductToDomain = (apiProduct: ApiProduct): DomainProduct => {
  return {
    id: apiProduct.id,
    title: apiProduct.title || "Unknown Product",
    description: apiProduct.description || "",
    category: apiProduct.category || "uncategorized",
    price: Math.round((apiProduct.price || 0) * 100) / 100, // Round to 2 decimals
    discountPercentage:
      Math.round((apiProduct.discountPercentage || 0) * 100) / 100,
    rating: Math.round((apiProduct.rating || 0) * 10) / 10, // Round to 1 decimal
    stock: Math.max(0, apiProduct.stock || 0), // Ensure non-negative
    brand: apiProduct.brand || "Unknown Brand",
    thumbnail: apiProduct.thumbnail || "",
    images: apiProduct.images || [],
    availabilityStatus: apiProduct.availabilityStatus || "Unknown",
  };
};

/**
 * Maps array of API Products to Domain Products
 */
export const mapProductsToDomain = (
  apiProducts: ApiProduct[]
): DomainProduct[] => {
  return apiProducts.map(mapProductToDomain);
};
