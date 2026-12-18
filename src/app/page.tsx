import { Preloader } from "@/components/ui/Preloader";
import { ExperienceShell } from "@/components/experience-switcher/ExperienceShell";
import { getPortfolioContent } from "@/lib/portfolio-store";

export default async function Home() {
  const content = await getPortfolioContent();

  return (
    <>
      <Preloader />
      <ExperienceShell content={content} />
    </>
  );
}
