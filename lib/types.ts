export type ListingType = "pg" | "hostel" | "rent";
export type Gender = "boys" | "girls" | "unisex";

export interface Listing {
  id: string;
  slug: string;
  name: string;
  type: ListingType;
  gender: Gender;
  area: string;
  address: string;
  /** Monthly rent in ₹ */
  price: number;
  /** Security deposit in ₹ */
  deposit: number;
  images: string[];
  amenities: string[];
  rating: number;
  reviews: number;
  owner: {
    name: string;
    phone: string;
  };
  description: string;
  occupancy: string;
  meals: boolean;
  verified: boolean;
  featured: boolean;
  /** Nearby college or landmark students will recognise */
  near: string;
}

export interface SearchFilters {
  q?: string;
  type?: ListingType | "";
  gender?: Gender | "";
  area?: string;
  maxPrice?: number;
  amenities?: string[];
  sort?: "price-asc" | "price-desc" | "rating" | "recommended";
}
