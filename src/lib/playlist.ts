export type PlaylistTrack = {
  id: string;
  title: string;
  channel: string;
  duration: string;
};

export type PlaylistData = {
  id: string;
  title: string;
  url: string;
  totalCount: number;
  tracks: PlaylistTrack[];
};

export const PLAYLIST_ID = "PLuePYOcTlb_G_eM99UB56MYd2J7SzGkgR";
export const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;

function extractTracks(obj: unknown, out: PlaylistTrack[]) {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj)) {
    for (const item of obj) extractTracks(item, out);
    return;
  }
  const rec = obj as Record<string, unknown>;
  if (rec.playlistVideoRenderer && typeof rec.playlistVideoRenderer === "object") {
    const vr = rec.playlistVideoRenderer as Record<string, unknown>;
    const vid = typeof vr.videoId === "string" ? vr.videoId : null;
    const titleRuns = (vr.title as { runs?: { text?: string }[] } | undefined)?.runs;
    const title = titleRuns?.[0]?.text ?? null;
    const chRuns = (vr.shortBylineText as { runs?: { text?: string }[] } | undefined)?.runs;
    const channel = chRuns?.[0]?.text ?? "";
    const duration = (vr.lengthText as { simpleText?: string } | undefined)?.simpleText ?? "";
    if (vid && title) {
      out.push({ id: vid, title, channel, duration });
    }
  }
  for (const v of Object.values(rec)) {
    extractTracks(v, out);
  }
}

let memoryCache: { data: PlaylistData; expiresAt: number } | null = null;

export async function fetchYouTubePlaylist(): Promise<PlaylistData> {
  if (memoryCache && Date.now() < memoryCache.expiresAt) {
    return memoryCache.data;
  }
  const fallback: PlaylistData = {
    id: PLAYLIST_ID,
    title: "Hanshal's Taste",
    url: PLAYLIST_URL,
    totalCount: 0,
    tracks: [],
  };
  try {
    const res = await fetch(PLAYLIST_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept-Language": "en-US,en;q=0.9",
      },
      // YouTube playlist HTML is ~2.1MB (above Next's 2MB data-cache cap); cache parsed tracks in memory instead.
      cache: "no-store",
    });
    if (!res.ok) return fallback;
    const html = await res.text();
    const m = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
    if (!m) return fallback;
    const data = JSON.parse(m[1]);
    const metaTitle =
      data?.metadata?.playlistMetadataRenderer?.title || "Hanshal's Taste";
    const found: PlaylistTrack[] = [];
    extractTracks(data, found);
    const seen = new Set<string>();
    const unique: PlaylistTrack[] = [];
    for (const t of found) {
      if (!seen.has(t.id)) {
        seen.add(t.id);
        unique.push(t);
      }
    }
    const parsed: PlaylistData = {
      id: PLAYLIST_ID,
      title: String(metaTitle),
      url: PLAYLIST_URL,
      totalCount: unique.length,
      tracks: unique.slice(0, 24),
    };
    memoryCache = { data: parsed, expiresAt: Date.now() + 3600_000 };
    return parsed;
  } catch {
    return fallback;
  }
}
