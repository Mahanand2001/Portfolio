import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import type { PortfolioContent } from "@/data/portfolio";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import {
  getPortfolioContent,
  resetPortfolioContent,
  savePortfolioContent,
} from "@/lib/portfolio-store";

function isValidPortfolioPayload(data: unknown): data is PortfolioContent {
  if (!data || typeof data !== "object") return false;
  const obj = data as Record<string, unknown>;
  return (
    Boolean(obj.hero && typeof obj.hero === "object") &&
    Boolean(obj.about && typeof obj.about === "object") &&
    Array.isArray(obj.experience) &&
    Array.isArray(obj.skills) &&
    Array.isArray(obj.projects) &&
    Boolean(obj.education && typeof obj.education === "object") &&
    Array.isArray(obj.certifications) &&
    Boolean(obj.contact && typeof obj.contact === "object") &&
    Boolean(
      obj.experiences &&
        typeof obj.experiences === "object" &&
        Array.isArray((obj.experiences as { items?: unknown }).items) &&
        (obj.experiences as { items: Array<{ enabled?: boolean }> }).items.some(
          (item) => item.enabled
        )
    )
  );
}

export async function GET() {
  const data = await getPortfolioContent();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "DATABASE_URL is not configured. Add your Neon PostgreSQL connection string to .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const payload = (await request.json()) as unknown;
    if (!isValidPortfolioPayload(payload)) {
      return NextResponse.json(
        { error: "Invalid portfolio data structure." },
        { status: 400 }
      );
    }

    const saved = await savePortfolioContent(payload);
    revalidateTag("portfolio", "max");
    revalidatePath("/");
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "Failed to save portfolio data." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "DATABASE_URL is not configured. Add your Neon PostgreSQL connection string to .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { action?: string };
    if (body.action !== "reset") {
      return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
    }
    const reset = await resetPortfolioContent();
    revalidateTag("portfolio", "max");
    revalidatePath("/");
    return NextResponse.json(reset);
  } catch {
    return NextResponse.json(
      { error: "Failed to reset portfolio data." },
      { status: 500 }
    );
  }
}
