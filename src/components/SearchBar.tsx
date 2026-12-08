import type { Ref } from "react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  ref?: Ref<HTMLInputElement>;
};

const SearchBar = ({ value, onChange, ref }: SearchBarProps) => (
  <div className="flex flex-col gap-1">
    <label htmlFor="experience-search" className="text-sm font-medium text-slate-700">
      Search by title
    </label>
    <input
      ref={ref}
      id="experience-search"
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="e.g. sail, street food, hike"
      autoComplete="off"
      className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
    />
  </div>
);

export default SearchBar;
