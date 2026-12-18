import { cacheTag } from "next/cache";
import {
  DEFAULT_EXPERIENCE_CONFIG,
  DEFAULT_PORTFOLIO_CONTENT,
  type ExperienceConfigItem,
  type PortfolioContent,
} from "@/data/portfolio";
import {
  ensurePortfolioTable,
  getSql,
  isDatabaseConfigured,
} from "@/lib/db";

const PORTFOLIO_ROW_ID = "main";

function mergeExperienceConfig(
  incoming?: Partial<PortfolioContent["experiences"]>
): PortfolioContent["experiences"] {
  if (!incoming || !Array.isArray(incoming.items) || incoming.items.length === 0) {
    return DEFAULT_EXPERIENCE_CONFIG;
  }

  const mergedItems: ExperienceConfigItem[] = DEFAULT_EXPERIENCE_CONFIG.items.map(
    (def) => {
      const custom = incoming.items?.find((item) => item.id === def.id);
      return custom ? { ...def, ...custom } : def;
    }
  );

  const enabledIds = new Set(
    mergedItems.filter((item) => item.enabled).map((item) => item.id)
  );
  if (enabledIds.size === 0) {
    mergedItems[0] = { ...mergedItems[0], enabled: true };
    enabledIds.add(mergedItems[0].id);
  }

  const defaultId =
    incoming.defaultExperienceId && enabledIds.has(incoming.defaultExperienceId)
      ? incoming.defaultExperienceId
      : mergedItems.find((item) => item.enabled)?.id ??
        DEFAULT_EXPERIENCE_CONFIG.defaultExperienceId;

  return {
    defaultExperienceId: defaultId,
    items: mergedItems.sort((a, b) => a.order - b.order),
  };
}

function normalizePortfolioContent(
  parsed: Partial<PortfolioContent>
): PortfolioContent {
  return {
    hero: { ...DEFAULT_PORTFOLIO_CONTENT.hero, ...parsed.hero },
    about: { ...DEFAULT_PORTFOLIO_CONTENT.about, ...parsed.about },
    experience: Array.isArray(parsed.experience)
      ? parsed.experience
      : DEFAULT_PORTFOLIO_CONTENT.experience,
    skills: Array.isArray(parsed.skills)
      ? parsed.skills
      : DEFAULT_PORTFOLIO_CONTENT.skills,
    projects: Array.isArray(parsed.projects)
      ? parsed.projects
      : DEFAULT_PORTFOLIO_CONTENT.projects,
    education: { ...DEFAULT_PORTFOLIO_CONTENT.education, ...parsed.education },
    certifications: Array.isArray(parsed.certifications)
      ? parsed.certifications
      : DEFAULT_PORTFOLIO_CONTENT.certifications,
    contact: { ...DEFAULT_PORTFOLIO_CONTENT.contact, ...parsed.contact },
    experiences: mergeExperienceConfig(parsed.experiences),
  };
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  "use cache";
  cacheTag("portfolio");

  if (!isDatabaseConfigured()) {
    return DEFAULT_PORTFOLIO_CONTENT;
  }

  try {
    await ensurePortfolioTable();
    const sql = getSql();
    const rows = (await sql`
      SELECT content FROM portfolio_content WHERE id = ${PORTFOLIO_ROW_ID} LIMIT 1
    `) as Array<{ content: Partial<PortfolioContent> }>;

    if (rows.length === 0) {
      // Seed the default content into Neon PostgreSQL on first read
      await sql`
        INSERT INTO portfolio_content (id, content)
        VALUES (${PORTFOLIO_ROW_ID}, ${JSON.stringify(DEFAULT_PORTFOLIO_CONTENT)}::jsonb)
        ON CONFLICT (id) DO NOTHING
      `;
      return DEFAULT_PORTFOLIO_CONTENT;
    }

    return normalizePortfolioContent(rows[0].content);
  } catch {
    return DEFAULT_PORTFOLIO_CONTENT;
  }
}

export async function savePortfolioContent(
  content: PortfolioContent
): Promise<PortfolioContent> {
  await ensurePortfolioTable();
  const sql = getSql();
  const normalized = normalizePortfolioContent(content);

  await sql`
    INSERT INTO portfolio_content (id, content, updated_at)
    VALUES (${PORTFOLIO_ROW_ID}, ${JSON.stringify(normalized)}::jsonb, NOW())
    ON CONFLICT (id)
    DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()
  `;

  return normalized;
}

export async function resetPortfolioContent(): Promise<PortfolioContent> {
  return savePortfolioContent(DEFAULT_PORTFOLIO_CONTENT);
}
