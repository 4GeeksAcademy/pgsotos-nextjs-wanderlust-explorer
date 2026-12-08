import { notFound } from "next/navigation";
import ExperienceDetail from "@/components/ExperienceDetail";
import { getExperienceById } from "@/lib/getExperienceById";

type ExperienceDetailContentProps = {
  params: Promise<{ id: string }>;
};

/** Awaits the route params (runtime data), so it must render inside <Suspense>. */
const ExperienceDetailContent = async ({
  params,
}: ExperienceDetailContentProps) => {
  const { id } = await params;
  const experience = getExperienceById(id);
  if (!experience) notFound();

  return <ExperienceDetail experience={experience} />;
};

export default ExperienceDetailContent;
