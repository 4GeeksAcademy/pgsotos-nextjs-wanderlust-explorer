import type { Experience } from "@/types/experience";
import ExperienceCard from "@/components/ExperienceCard";

type ExperienceListProps = {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  /** Number of leading cards whose images load with priority. */
  priorityCount?: number;
};

const ExperienceList = ({
  experiences,
  isFavorite,
  onToggleFavorite,
  priorityCount = 0,
}: ExperienceListProps) => (
  <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {experiences.map((experience, index) => (
      <li key={experience.id}>
        <ExperienceCard
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          onToggleFavorite={onToggleFavorite}
          priority={index < priorityCount}
        />
      </li>
    ))}
  </ul>
);

export default ExperienceList;
