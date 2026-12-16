/* Server only: the projects shown on /ops and the live checks behind it. */
import { GOOGLE_REVIEWS_URL, INSTAGRAM_URL } from "./site";

const VERCEL = "https://vercel.com/stanislavailievska-3729s-projects";
const TEAM_ID = "team_F2HyGja5A39dwTuYz2c4hO41";

type Link = [label: string, url: string];
export type Project = {
  name: string;
  /** Checked on every page load. */
  url?: string;
  /** Vercel project on our team: latest production deploy and failed builds. */
  vercel?: string;
  links: Link[];
};

const vercelLinks = (p: string): Link[] => [
  ["Vercel", `${VERCEL}/${p}`],
  ["Deployments", `${VERCEL}/${p}/deployments`],
  ["Logs", `${VERCEL}/${p}/logs`],
  ["Analytics", `${VERCEL}/${p}/analytics`],
  ["Speed", `${VERCEL}/${p}/speed-insights`],
];

export const PROJECTS: Project[] = [
  {
    name: "Luna Digital", url: "https://lunadigital.pro", vercel: "luna-digital",
    links: [["Site", "https://lunadigital.pro"], ...vercelLinks("luna-digital"), ["GitHub", "https://github.com/Stanislava99/Luna-Digital"]],
  },
  {
    name: "Sea & Ski Villas", url: "https://seaandskivillas.com", vercel: "sea-and-ski-prod",
    links: [["Site", "https://seaandskivillas.com"], ["Admin", "https://seaandskivillas.com/admin"], ...vercelLinks("sea-and-ski-prod"),
      ["GitHub", "https://github.com/Stanislava99/Peak-Palm"], ["Stripe", "https://dashboard.stripe.com"]],
  },
  {
    name: "Sea & Ski (test)", vercel: "sea-and-ski-test",
    links: [...vercelLinks("sea-and-ski-test"), ["GitHub", "https://github.com/Stanislava99/Peak-Palm/pulls"]],
  },
  {
    // shortcut: on another Vercel team our token can't read, so only the site check; add its team id to get deploys
    name: "Zlatarska Idila", url: "https://www.zlatarskaidila.com",
    links: [["Site", "https://www.zlatarskaidila.com"], ["English", "https://www.zlatarskaidila.com/en"], ["GitHub", "https://github.com/Luna-Digital-Pro/demos"]],
  },
];

export const GENERAL_LINKS: Link[] = [
  ["Google Business", GOOGLE_REVIEWS_URL],
  ["Instagram", INSTAGRAM_URL],
  ["Search Console", "https://search.google.com/search-console"],
  ["Vercel team", VERCEL],
  ["GitHub", "https://github.com/Stanislava99"],
  ["GitHub org", "https://github.com/Luna-Digital-Pro"],
];

export type Health = "ok" | "warn" | "down" | "unknown";
export type SiteCheck = { ok: boolean; status: number | null; ms: number; error?: string };
export type DeployCheck = {
  state: string; created: number; message: string; branch: string; link: string; url: string; failedWeek: number;
} | { error: string };
export type Report = { project: Project; site?: SiteCheck; deploy?: DeployCheck; health: Health; notes: string[] };

const SLOW_MS = 3000;

async function checkSite(url: string): Promise<SiteCheck> {
  const start = Date.now();
  try {
    const res = await fetch(url, { cache: "no-store", redirect: "follow", signal: AbortSignal.timeout(10_000) });
    return { ok: res.ok, status: res.status, ms: Date.now() - start };
  } catch (e) {
    return { ok: false, status: null, ms: Date.now() - start, error: e instanceof Error ? e.name : "failed" };
  }
}

type VercelDeploy = { state?: string; readyState?: string; created: number; url: string; inspectorUrl: string; meta?: Record<string, string> };

async function checkDeploys(project: string): Promise<DeployCheck> {
  const token = process.env.VERCEL_TOKEN;
  if (!token) return { error: "VERCEL_TOKEN not set" };
  try {
    const res = await fetch(`https://api.vercel.com/v6/deployments?projectId=${project}&teamId=${TEAM_ID}&target=production&limit=20`, {
      headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return { error: `Vercel API ${res.status}` };
    const list = ((await res.json()) as { deployments: VercelDeploy[] }).deployments;
    if (!list.length) return { error: "No production deploys" };
    const weekAgo = Date.now() - 7 * 864e5;
    const d = list[0];
    return {
      state: d.state ?? d.readyState ?? "UNKNOWN",
      created: d.created,
      message: (d.meta?.githubCommitMessage ?? "").split("\n")[0],
      branch: d.meta?.githubCommitRef ?? "",
      link: d.inspectorUrl,
      url: `https://${d.url}`,
      failedWeek: list.filter((x) => (x.state ?? x.readyState) === "ERROR" && x.created > weekAgo).length,
    };
  } catch (e) {
    return { error: e instanceof Error ? e.name : "Vercel API failed" };
  }
}

/** Worst of: site down or last deploy failed = down; slow, building or a failed build this week = warn. */
export function judge(site?: SiteCheck, deploy?: DeployCheck): { health: Health; notes: string[] } {
  const notes: string[] = [];
  let down = false, warn = false;
  if (site) {
    if (!site.ok) { down = true; notes.push(site.status ? `Site answers ${site.status}` : `Site unreachable (${site.error})`); }
    else if (site.ms > SLOW_MS) { warn = true; notes.push(`Slow: ${(site.ms / 1000).toFixed(1)}s`); }
  }
  if (deploy && "state" in deploy) {
    if (deploy.state === "ERROR") { down = true; notes.push("Last production deploy failed"); }
    else if (deploy.state !== "READY") { warn = true; notes.push(`Deploy ${deploy.state.toLowerCase()}`); }
    if (deploy.failedWeek) { warn = true; notes.push(`${deploy.failedWeek} failed deploy${deploy.failedWeek > 1 ? "s" : ""} this week`); }
  } else if (deploy) notes.push(deploy.error);
  const health: Health = down ? "down" : warn ? "warn" : site || (deploy && "state" in deploy) ? "ok" : "unknown";
  return { health, notes };
}

export async function report(): Promise<Report[]> {
  return Promise.all(PROJECTS.map(async (project) => {
    const [site, deploy] = await Promise.all([
      project.url ? checkSite(project.url) : undefined,
      project.vercel ? checkDeploys(project.vercel) : undefined,
    ]);
    return { project, site, deploy, ...judge(site, deploy) };
  }));
}
