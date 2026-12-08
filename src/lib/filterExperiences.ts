import { CATEGORIES, type Category, type Experience } from "@/types/experience";

export type ExperienceFilters = {
  search: string;
  /** Empty string means "All categories". */
  category: Category | "";
  /** Empty string means "All destinations". A country or a "City, Country". */
  destination: string;
};

export type DestinationOptions = {
  countries: string[];
  cities: string[];
};

/** Escapes every regex metacharacter so user input is matched literally. */
export const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const isCategory = (value: string | null): value is Category =>
  CATEGORIES.some((category) => category === value);

const matchesDestination = (itemDestination: string, value: string): boolean =>
  value === "" ||
  itemDestination === value ||
  itemDestination.endsWith(`, ${value}`);

export const filterExperiences = (
  experiences: Experience[],
  { search, category, destination }: ExperienceFilters,
): Experience[] => {
  const pattern = new RegExp(escapeRegExp(search.trim()), "i");
  return experiences.filter(
    ({ title, category: itemCategory, destination: itemDestination }) =>
      pattern.test(title) &&
      (category === "" || itemCategory === category) &&
      matchesDestination(itemDestination, destination),
  );
};

/** Distinct, sorted countries and cities found in the dataset. */
export const getDestinationOptions = (
  experiences: Experience[],
): DestinationOptions => {
  const cities = new Set<string>();
  const countries = new Set<string>();
  for (const { destination } of experiences) {
    cities.add(destination);
    countries.add(destination.slice(destination.lastIndexOf(", ") + 2));
  }
  return {
    countries: [...countries].sort((a, b) => a.localeCompare(b)),
    cities: [...cities].sort((a, b) => a.localeCompare(b)),
  };
};
