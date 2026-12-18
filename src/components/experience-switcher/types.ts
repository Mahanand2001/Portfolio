import type { ExperienceConfigItem, PortfolioContent } from "@/data/portfolio";

export interface ExperienceViewProps {
  content: PortfolioContent;
  config: ExperienceConfigItem;
  onOpenSwitcher: () => void;
}
