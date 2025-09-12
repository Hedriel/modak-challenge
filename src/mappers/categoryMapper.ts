import { ApiCategory } from "../types/api";
import { DomainCategory } from "../types/domain";

/**
 * Maps API Category response to Domain Category model
 * Transforms and formats data from API to domain requirements
 */
export const mapCategoryToDomain = (
  apiCategory: ApiCategory
): DomainCategory => {
  return {
    slug: apiCategory.slug,
    name: apiCategory.name,
    displayName: formatCategoryName(apiCategory.name),
  };
};

/**
 * Maps array of API Categories to Domain Categories
 */
export const mapCategoriesToDomain = (
  apiCategories: ApiCategory[]
): DomainCategory[] => {
  return apiCategories.map(mapCategoryToDomain);
};

/**
 * Formats category name for better UI display
 * Converts kebab-case to Title Case
 */
const formatCategoryName = (name: string): string => {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
