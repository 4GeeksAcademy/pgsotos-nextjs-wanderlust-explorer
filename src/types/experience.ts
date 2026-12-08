export const CATEGORIES = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: Category;
  /** City and country, e.g. "Bangkok, Thailand". */
  destination: string;
  /** Price per person in USD. */
  price: number;
  /** Average rating from 0 to 5. */
  rating: number;
  imageUrl: string;
}
