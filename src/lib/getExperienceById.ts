import { experiences } from "@/data/experiences";
import type { Experience } from "@/types/experience";

/** Returns the experience with the given id, or undefined when it does not exist. */
export const getExperienceById = (id: string): Experience | undefined =>
  experiences.find((experience) => experience.id === id);
