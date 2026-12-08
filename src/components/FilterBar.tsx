import { CATEGORIES } from "@/types/experience";
import { isCategory, type DestinationOptions, type ExperienceFilters } from "@/lib/filterExperiences";

type FilterBarProps = {
  category: ExperienceFilters["category"];
  destination: string;
  destinationOptions: DestinationOptions;
  onCategoryChange: (category: ExperienceFilters["category"]) => void;
  onDestinationChange: (destination: string) => void;
};

const labelClass = "text-sm font-medium text-slate-700";
const selectClass =
  "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

const FilterBar = ({
  category,
  destination,
  destinationOptions,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    <div className="flex flex-col gap-1">
      <label htmlFor="experience-category" className={labelClass}>
        Category
      </label>
      <select
        id="experience-category"
        value={category}
        onChange={(event) =>
          onCategoryChange(isCategory(event.target.value) ? event.target.value : "")
        }
        className={selectClass}
      >
        <option value="">All categories</option>
        {CATEGORIES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
    <div className="flex flex-col gap-1">
      <label htmlFor="experience-destination" className={labelClass}>
        Destination
      </label>
      <select
        id="experience-destination"
        value={destination}
        onChange={(event) => onDestinationChange(event.target.value)}
        className={selectClass}
      >
        <option value="">All destinations</option>
        <optgroup label="Countries">
          {destinationOptions.countries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </optgroup>
        <optgroup label="Cities">
          {destinationOptions.cities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  </div>
);

export default FilterBar;
