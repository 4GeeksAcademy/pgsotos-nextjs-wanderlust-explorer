import Image from "next/image";
import type { Experience } from "@/types/experience";
import ExperienceActions from "@/components/ExperienceActions";

type ExperienceDetailProps = {
  experience: Experience;
};

const ExperienceDetail = ({ experience }: ExperienceDetailProps) => {
  const { id, title, description, destination, category, rating, price, imageUrl } =
    experience;

  return (
    <article className="flex flex-col gap-6">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200">
        <Image
          src={imageUrl}
          alt={`${category} experience illustration`}
          width={1200}
          height={800}
          unoptimized
          priority
          className="aspect-[3/2] w-full object-cover"
        />
        <ExperienceActions id={id} title={title} />
      </div>
      <div className="flex flex-col gap-3">
        <span className="w-fit rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
          {category}
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          {title}
        </h1>
        <p className="text-base text-slate-600">{destination}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
          <p className="flex items-center gap-1 font-medium text-slate-800">
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 text-amber-500" fill="currentColor">
              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
            </svg>
            <span className="sr-only">Rating:</span>
            {rating.toFixed(1)}
          </p>
          <p className="text-slate-600">
            <span className="text-xl font-semibold text-slate-900">${price}</span> per person
          </p>
        </div>
        <p className="max-w-prose text-base leading-relaxed text-slate-700">
          {description}
        </p>
      </div>
    </article>
  );
};

export default ExperienceDetail;
