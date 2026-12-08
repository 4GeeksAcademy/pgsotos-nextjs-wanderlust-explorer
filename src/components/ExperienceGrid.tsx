import type { Experience } from "@/types/experience";
import ExperienceCard from "@/components/ExperienceCard";

// Cards in the first row on xl screens; they are likely above the fold.
const EAGER_IMAGE_COUNT = 4;

type ExperienceGridProps = {
  experiences: Experience[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onClearFilters: () => void;
};

const ExperienceGrid = ({
  experiences,
  isFavorite,
  onToggleFavorite,
  onClearFilters,
}: ExperienceGridProps) => {
  if (experiences.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 px-4 py-16 text-center">
        <p className="text-lg font-medium text-slate-800">
          No se encontraron resultados
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex min-h-11 items-center rounded-full bg-indigo-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Clear filters
        </button>
      </div>
    );
  }

  return (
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
};

export default ExperienceGrid;
