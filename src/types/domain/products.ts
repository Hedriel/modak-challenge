// Domain model types for products
export interface DomainProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  thumbnail: string;
  images: string[];
  availabilityStatus: string;
  // Simplified domain model - essential fields for UI
}
