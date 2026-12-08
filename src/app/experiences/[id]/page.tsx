import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ExperienceDetailContent from "@/components/ExperienceDetailContent";
import ExperienceDetailSkeleton from "@/components/ExperienceDetailSkeleton";
import { experiences } from "@/data/experiences";
import { getExperienceById } from "@/lib/getExperienceById";

export const generateStaticParams = () =>
  experiences.map(({ id }) => ({ id }));

export const generateMetadata = async ({
  params,
}: PageProps<"/experiences/[id]">): Promise<Metadata> => {
  const { id } = await params;
  const experience = getExperienceById(id);
  if (!experience) {
    return { title: "Experience not found | Wanderlust Explorer" };
  }
  return {
    title: `${experience.title} | Wanderlust Explorer`,
    description: experience.description,
  };
};

const ExperienceDetailPage = ({ params }: PageProps<"/experiences/[id]">) => (
  <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8 md:px-6">
    <Link
      href="/experiences"
      className="w-fit rounded text-sm font-medium text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
    >
      <span aria-hidden="true">&larr; </span>Back to experiences
    </Link>
    <Suspense fallback={<ExperienceDetailSkeleton />}>
      <ExperienceDetailContent params={params} />
    </Suspense>
  </main>
);

export default ExperienceDetailPage;
