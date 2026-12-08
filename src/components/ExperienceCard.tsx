import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/types/experience";
import FavoriteButton from "@/components/FavoriteButton";

type ExperienceCardProps = {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  /** Above-the-fold card: load its image eagerly with high fetch priority. */
  priority?: boolean;
};

const ExperienceCard = memo(function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
  priority = false,
}: ExperienceCardProps) {
  const { id, title, destination, category, rating, price, imageUrl } = experience;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/experiences/${id}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
      >
        <Image
          src={imageUrl}
          alt=""
          width={600}
          height={400}
          unoptimized
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="aspect-[3/2] w-full object-cover"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <span className="w-fit rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
            {category}
          </span>
          <h2 className="text-base font-semibold leading-snug text-slate-900">
            {title}
          </h2>
          <p className="text-sm text-slate-600">{destination}</p>
          <div className="mt-auto flex items-center justify-between pt-2 text-sm">
            <p className="flex items-center gap-1 font-medium text-slate-800">
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 text-amber-500" fill="currentColor">
                <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
              </svg>
              <span className="sr-only">Rating:</span>
              {rating.toFixed(1)}
            </p>
            <p className="text-slate-600">
              <span className="font-semibold text-slate-900">${price}</span> per person
            </p>
          </div>
        </div>
      </Link>
      <FavoriteButton
        id={id}
        title={title}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    </article>
  );
});

export default ExperienceCard;
