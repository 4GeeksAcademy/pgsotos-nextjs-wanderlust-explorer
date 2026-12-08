import type { Experience } from "@/types/experience";
import ExperienceCard from "@/components/ExperienceCard";

// Cards in the first row on xl screens; they are likely above the fold.
const EAGER_IMAGE_COUNT = 4;

type ExperienceListProps = {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
};

const ExperienceList = ({
  experiences,
  isFavorite,
  onToggleFavorite,
}: ExperienceListProps) => (
  <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {experiences.map((experience, index) => (
      <li key={experience.id}>
        <ExperienceCard
          experience={experience}
          isFavorite={isFavorite(experience.id)}
          onToggleFavorite={onToggleFavorite}
          eagerImage={index < EAGER_IMAGE_COUNT}
        />
      </li>
    ))}
  </ul>
);

export default ExperienceList;
