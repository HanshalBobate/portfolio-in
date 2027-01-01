import fs from "node:fs";
import path from "node:path";

export type CodolioPlatform = {
  platform: string;
  label: string;
  handle: string;
  url: string;
  solved: number;
  easy: number | null;
  medium: number | null;
  hard: number | null;
  rating: number | null;
  maxRating: number | null;
  rank: string | null;
  activeDays: number | null;
  maxStreak: number | null;
  contests: number;
  badges: number;
};

export type CodolioData = {
  profileName: string;
  displayName: string;
  bio: string;
  country: string;
  profileUrl: string;
  profileViews: number | null;
  totalSolved: number;
  totalContests: number;
  totalBadges: number;
  activeDaysTotal: number;
  maxStreakOverall: number;
  bestRating: { value: number; platform: string } | null;
  platforms: CodolioPlatform[];
  topics: { name: string; count: number }[];
  heatmap: { date: string; count: number }[];
  fetchedAt: string;
  live: boolean;
};

const PLATFORM_META: Record<string, { label: string; url: (h: string) => string }> = {
  leetcode: { label: "LeetCode", url: (h) => `https://leetcode.com/u/${h}/` },
  codechef: { label: "CodeChef", url: (h) => `https://www.codechef.com/users/${h}` },
  geeksforgeeks: { label: "GeeksforGeeks", url: (h) => `https://www.geeksforgeeks.org/user/${h}/` },
  codeforces: { label: "Codeforces", url: (h) => `https://codeforces.com/profile/${h}` },
  codestudio: { label: "CodeStudio", url: () => "https://www.naukri.com/code360" },
  interviewbit: { label: "InterviewBit", url: (h) => `https://www.interviewbit.com/profile/${h}/` },
  hackerrank: { label: "HackerRank", url: (h) => `https://www.hackerrank.com/profile/${h}` },
  atcoder: { label: "AtCoder", url: (h) => `https://atcoder.jp/users/${h}` },
};

const TOPIC_SKIP = new Set(["python", "cpp", "c++", "python-loops", "python-conditionals", "java", "javascript"]);

export const CODOLIO_USER = "HanshalBobate";
export const CODOLIO_URL = `https://codolio.com/profile/${CODOLIO_USER}`;

const SNAPSHOT_PATH = path.join(process.cwd(), "src/data/codolio-snapshot.json");

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readSnapshot(): CodolioData | null {
  try {
    if (!fs.existsSync(SNAPSHOT_PATH)) return null;
    const raw = fs.readFileSync(SNAPSHOT_PATH, "utf-8");
    const parsed = JSON.parse(raw) as CodolioData;
    if (!parsed || typeof parsed.fetchedAt !== "string" || !Array.isArray(parsed.platforms)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeSnapshot(data: CodolioData) {
  try {
    fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Read-only filesystems (e.g. serverless deployments) still return fresh data from memory/ISR.
  }
}

// In-memory guard so serverless/read-only deployments also refresh at most once per day per instance.
let memorySnapshot: CodolioData | null = null;

export async function fetchCodolioProfile(): Promise<CodolioData | null> {
  const today = todayKey();
  const cached = memorySnapshot ?? readSnapshot();

  // Only call Codolio's API when the last saved snapshot date != today (UTC YYYY-MM-DD).
  if (cached && cached.fetchedAt.slice(0, 10) === today) {
    memorySnapshot = cached;
    return cached;
  }

  try {
    const res = await fetch(`https://api.codolio.com/profile?userKey=${CODOLIO_USER}`, {
      headers: { "User-Agent": "hanshal-field-journal/1.0" },
      cache: "no-store",
    });
    if (!res.ok) return cached;
    const json = await res.json();
    const d = json?.data;
    if (!d) return null;

    const rawPlatforms: Record<string, unknown>[] =
      d?.platformProfiles?.platformProfiles ?? [];

    const platforms: CodolioPlatform[] = [];
    const dayCounts = new Map<string, number>();
    const topicCounts = new Map<string, number>();
    let totalSolved = 0;
    let totalContests = 0;
    let totalBadges = 0;
    let maxStreakOverall = 0;
    let bestRating: { value: number; platform: string } | null = null;

    for (const item of rawPlatforms) {
      const key = String(item.platform ?? "").toLowerCase();
      const meta = PLATFORM_META[key] ?? { label: key, url: () => CODOLIO_URL };
      const us = (item.userStats ?? {}) as Record<string, unknown>;
      const qs = (item.totalQuestionStats ?? {}) as Record<string, unknown>;
      const da = (item.dailyActivityStatsResponse ?? {}) as Record<string, unknown>;
      const contestsList = ((item.contestActivityStats as Record<string, unknown> | undefined)?.contestActivityList ?? []) as unknown[];
      const badgesList = ((item.badgeStats as Record<string, unknown> | undefined)?.badgeList ?? []) as unknown[];

      const solved = Number(qs.totalQuestionCounts ?? 0) || 0;
      const easy = typeof qs.easyQuestionCounts === "number" ? qs.easyQuestionCounts : null;
      const medium = typeof qs.mediumQuestionCounts === "number" ? qs.mediumQuestionCounts : null;
      const hard = typeof qs.hardQuestionCounts === "number" ? qs.hardQuestionCounts : null;
      const rating = typeof us.currentRating === "number" ? Math.round(us.currentRating) : null;
      const maxRating = typeof us.maxRating === "number" ? Math.round(us.maxRating) : null;
      const rank = typeof us.rank === "string" ? us.rank : null;
      const activeDays = typeof da.totalActiveDays === "number" ? da.totalActiveDays : null;
      const maxStreak = typeof da.maxStreak === "number" ? da.maxStreak : null;
      const handle = typeof us.handle === "string" ? us.handle : "";

      totalSolved += solved;
      totalContests += contestsList.length;
      totalBadges += badgesList.length;
      if (maxStreak && maxStreak > maxStreakOverall) maxStreakOverall = maxStreak;

      const peak = maxRating ?? rating;
      if (peak && (!bestRating || peak > bestRating.value)) {
        bestRating = { value: peak, platform: meta.label };
      }

      // Merge calendar timestamps (unix seconds) into UTC YYYY-MM-DD
      const cal = (da.submissionCalendar ?? {}) as Record<string, number>;
      for (const [ts, c] of Object.entries(cal)) {
        const num = Number(ts);
        const cnt = Number(c);
        if (!Number.isFinite(num) || !Number.isFinite(cnt) || cnt <= 0) continue;
        const iso = new Date(num * 1000).toISOString().slice(0, 10);
        dayCounts.set(iso, (dayCounts.get(iso) ?? 0) + cnt);
      }

      // Aggregate topics
      const dist = ((item.topicAnalysisStats as Record<string, unknown> | undefined)?.topicWiseDistribution ?? {}) as Record<string, number>;
      for (const [topic, c] of Object.entries(dist)) {
        const cnt = Number(c);
        if (!Number.isFinite(cnt) || cnt <= 0) continue;
        const low = topic.toLowerCase();
        if (TOPIC_SKIP.has(low)) continue;
        const norm = topic === "Graph Theory" ? "Graphs" : topic;
        topicCounts.set(norm, (topicCounts.get(norm) ?? 0) + cnt);
      }

      if (solved > 0 || rating !== null || contestsList.length > 0) {
        platforms.push({
          platform: key,
          label: meta.label,
          handle: key === "codestudio" ? "hanshal" : handle,
          url: handle ? meta.url(handle) : CODOLIO_URL,
          solved,
          easy,
          medium,
          hard,
          rating,
          maxRating,
          rank,
          activeDays,
          maxStreak,
          contests: contestsList.length,
          badges: badgesList.length,
        });
      }
    }

    platforms.sort((a, b) => b.solved - a.solved);

    const topics = Array.from(topicCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Build contiguous last 26 weeks (182 days) heatmap ending at the latest active day or today
    const now = new Date();
    const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    // If API has future-relative dates (e.g. local clock differs), extend end to max key if close
    const sortedKeys = Array.from(dayCounts.keys()).sort();
    let heatmapEnd = end;
    if (sortedKeys.length > 0) {
      const latest = new Date(`${sortedKeys[sortedKeys.length - 1]}T00:00:00Z`);
      if (latest > heatmapEnd || end.getTime() - latest.getTime() > 140 * 86400_000) {
        heatmapEnd = latest;
      }
    }
    // Align end to Saturday so weeks stack neatly Sunday..Saturday
    const endDay = heatmapEnd.getUTCDay();
    const alignedEnd = new Date(heatmapEnd.getTime() + (6 - endDay) * 86400_000);
    const totalDays = 26 * 7; // 26 weeks
    const heatmap: { date: string; count: number }[] = [];
    for (let i = totalDays - 1; i >= 0; i--) {
      const dt = new Date(alignedEnd.getTime() - i * 86400_000);
      const iso = dt.toISOString().slice(0, 10);
      heatmap.push({ date: iso, count: dayCounts.get(iso) ?? 0 });
    }

    const upd = d?.userDetails?.userPersonalDetails ?? {};
    const snapshot: CodolioData = {
      profileName: String(d.profileName ?? CODOLIO_USER),
      displayName: [d.firstName, d.secondName].filter(Boolean).join(" ") || CODOLIO_USER,
      bio: String(upd.bio ?? ""),
      country: String(upd.country ?? "India"),
      profileUrl: CODOLIO_URL,
      profileViews: typeof d.profileViews === "number" ? d.profileViews : null,
      totalSolved,
      totalContests,
      totalBadges,
      activeDaysTotal: dayCounts.size,
      maxStreakOverall,
      bestRating,
      platforms,
      topics,
      heatmap,
      fetchedAt: new Date().toISOString(),
      live: true,
    };
    memorySnapshot = snapshot;
    writeSnapshot(snapshot);
    return snapshot;
  } catch {
    return cached;
  }
}
