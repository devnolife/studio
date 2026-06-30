// Build-time / ISR fetch of the latest public repos for devnolife.
// No auth needed (public API). Revalidates daily so new repos appear automatically.

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
};

const FALLBACK: Repo[] = [
  {
    name: "capstone",
    description:
      "Capstone project management platform for informatics students — submission, review, and grading.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/capstone",
    pushedAt: "2026-06-29T00:00:00Z",
  },
  {
    name: "tajwid",
    description: "Web platform for assessing students' Qur'an recitation (tajwid) with scoring.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/tajwid",
    pushedAt: "2026-06-29T00:00:00Z",
  },
  {
    name: "llm-wizard-research",
    description:
      "Neuro-symbolic agentic system that detects synthesis gaps in scientific literature.",
    language: "Python",
    stars: 1,
    url: "https://github.com/devnolife/llm-wizard-research",
    pushedAt: "2026-06-28T00:00:00Z",
  },
  {
    name: "metito-id",
    description: "Heavy-equipment e-commerce storefront built with Next.js.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/metito-id",
    pushedAt: "2026-06-22T00:00:00Z",
  },
  {
    name: "karirku",
    description: "AI career copilot for the Indonesian job market — assess, plan, and apply.",
    language: "TypeScript",
    stars: 0,
    url: "https://github.com/devnolife/karirku",
    pushedAt: "2026-06-20T00:00:00Z",
  },
  {
    name: "magic-ide",
    description:
      "Browser-based Python learning IDE with a Monaco editor and animated visualizations.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/magic-ide",
    pushedAt: "2026-03-31T00:00:00Z",
  },
];

export async function getRecentRepos(limit = 6): Promise<Repo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/devnolife/repos?sort=pushed&per_page=100&type=owner",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "devnolife-studio",
        },
        next: { revalidate: 86400 },
      },
    );
    if (!res.ok) return FALLBACK.slice(0, limit);

    const data = (await res.json()) as GitHubRepo[];
    const repos = data
      .filter((r) => !r.fork && !r.archived && !r.private)
      .slice(0, limit)
      .map<Repo>((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: r.html_url,
        pushedAt: r.pushed_at,
      }));

    return repos.length ? repos : FALLBACK.slice(0, limit);
  } catch {
    return FALLBACK.slice(0, limit);
  }
}
