"use client";
import { useState } from "react";
import type { CodolioData } from "@/lib/codolio";

function formatShortDate(iso: string) {
  try {
    const dt = new Date(`${iso}T00:00:00Z`);
    return dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  } catch {
    return iso;
  }
}

function heatLevel(count: number) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export default function CodolioPlate({
  initialData,
  profileUrl,
}: {
  initialData: CodolioData | null;
  profileUrl: string;
}) {
  const data = initialData;
  const [hoverDay, setHoverDay] = useState<{ date: string; count: number } | null>(null);

  const maxTopic = data?.topics?.[0]?.count || 1;
  // Organize heatmap into columns of 7 (weeks)
  const weeks: { date: string; count: number }[][] = [];
  let windowTotal = 0;
  let peakDay: { date: string; count: number } | null = null;
  if (data?.heatmap) {
    for (const d of data.heatmap) {
      windowTotal += d.count;
      if (!peakDay || d.count > peakDay.count) peakDay = d;
    }
    for (let i = 0; i < data.heatmap.length; i += 7) {
      weeks.push(data.heatmap.slice(i, i + 7));
    }
  }

  return (
    <section id="cp" className="chapter teal-surface cp-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar dark">
          <span className="chapter-code light">PLATE 08 OF 08 / COMPETITIVE CODING</span>
          <span className="chapter-loc light">@HANSHALBOBATE</span>
        </div>

        <div className="plate-header dark">
          <div>
            <p className="plate-kicker">
              <span>Algorithms &amp; Problem Solving</span>
              <span>LeetCode · CodeChef · GFG · Codeforces</span>
              <span className="stamp-inline amber">Daily Snapshot</span>
            </p>
            <p className="plate-project-name">Competitive Coding</p>
            <h2 className="plate-question">Where does the proof hold?</h2>
          </div>

          <div className="cp-head-actions">
            <a
              className="journal-btn cp-link-btn"
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
            >
              Codolio Profile ↗
            </a>
          </div>
        </div>

        {!data ? (
          <div className="cp-fallback">
            <p>Live Codolio stats could not be loaded during this request.</p>
            <a href={profileUrl} target="_blank" rel="noreferrer" className="journal-btn cp-link-btn">
              View live profile on Codolio ↗
            </a>
          </div>
        ) : (
          <>
            {/* Top live KPI ledger */}
            <div className="cp-kpi-strip">
              <div className="cp-kpi primary">
                <span className="mono-label light-amber">Total Solved</span>
                <strong>{data.totalSolved}</strong>
                <small>Across {data.platforms.filter((p) => p.solved > 0).length} active platforms</small>
              </div>
              <div className="cp-kpi">
                <span className="mono-label cp-muted">Peak Rating</span>
                <strong>{data.bestRating ? data.bestRating.value : "—"}</strong>
                <small>{data.bestRating ? data.bestRating.platform : "Unrated"}</small>
              </div>
              <div className="cp-kpi">
                <span className="mono-label cp-muted">Contests</span>
                <strong>{data.totalContests}</strong>
                <small>Recorded participations</small>
              </div>
              <div className="cp-kpi">
                <span className="mono-label cp-muted">Active Days</span>
                <strong>{data.activeDaysTotal}</strong>
                <small>Max streak {data.maxStreakOverall}d</small>
              </div>
              <div className="cp-kpi">
                <span className="mono-label cp-muted">Badges</span>
                <strong>{data.totalBadges}</strong>
                <small>Platform milestones</small>
              </div>
            </div>

            {/* Middle: Live combined heatmap + Top live topics */}
            <div className="cp-data-grid">
              <div className="cp-panel">
                <div className="cp-panel-head">
                  <span className="mono-label light-amber">Activity Ledger · Last 26 Weeks</span>
                  <span className="mono-label cp-muted" aria-live="polite">
                    {hoverDay
                      ? `${formatShortDate(hoverDay.date)} · ${hoverDay.count} submission${hoverDay.count === 1 ? "" : "s"}`
                      : "Hover a cell for date"}
                  </span>
                </div>

                <div className="heatmap-scroll">
                  <div className="heatmap-grid" role="img" aria-label="26-week combined coding submission activity heatmap">
                    {weeks.map((week, wi) => (
                      <div key={wi} className="hm-col">
                        {week.map((day) => (
                          <button
                            key={day.date}
                            type="button"
                            className={`hm-cell lv-${heatLevel(day.count)}`}
                            aria-label={`${formatShortDate(day.date)}: ${day.count} submissions`}
                            onMouseEnter={() => setHoverDay(day)}
                            onFocus={() => setHoverDay(day)}
                            onMouseLeave={() => setHoverDay(null)}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="heatmap-legend">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lv) => (
                    <i key={lv} className={`hm-cell lv-${lv}`} aria-hidden="true" />
                  ))}
                  <span>More</span>
                </div>

                <dl className="hm-summary">
                  <div>
                    <dt>26-Week Total</dt>
                    <dd>{windowTotal} submissions</dd>
                  </div>
                  <div>
                    <dt>Peak Day</dt>
                    <dd>{peakDay && peakDay.count > 0 ? `${peakDay.count} · ${formatShortDate(peakDay.date)}` : "—"}</dd>
                  </div>
                  <div>
                    <dt>Active Ratio</dt>
                    <dd>
                      {data.heatmap.length > 0
                        ? `${Math.round((data.heatmap.filter((d) => d.count > 0).length / data.heatmap.length) * 100)}% of days`
                        : "—"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="cp-panel">
                <div className="cp-panel-head">
                  <span className="mono-label light-amber">Live Topic Distribution</span>
                  <span className="mono-label cp-muted">Top {data.topics.length}</span>
                </div>
                <ul className="topic-bars">
                  {data.topics.map((t) => (
                    <li key={t.name}>
                      <div className="tb-meta">
                        <span>{t.name}</span>
                        <strong>{t.count}</strong>
                      </div>
                      <div className="tb-track">
                        <i style={{ width: `${Math.max(4, Math.round((t.count / maxTopic) * 100))}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom: Platform breakdown ledger */}
            <div className="cp-platforms">
              <div className="cp-panel-head">
                <span className="mono-label light-amber">Platform Breakdown</span>
                <span className="mono-label cp-muted">Live handles &amp; difficulty split</span>
              </div>
              <div className="platform-grid">
                {data.platforms.map((pl) => {
                  const hasSplit = pl.easy !== null || pl.medium !== null || pl.hard !== null;
                  const sum = (pl.easy ?? 0) + (pl.medium ?? 0) + (pl.hard ?? 0) || 1;
                  return (
                    <a
                      key={pl.platform}
                      href={pl.url}
                      target="_blank"
                      rel="noreferrer"
                      className="platform-card"
                    >
                      <div className="pc-top">
                        <strong>{pl.label}</strong>
                        <span aria-hidden="true">↗</span>
                      </div>
                      <span className="pc-handle">@{pl.handle}</span>
                      <div className="pc-solved">
                        <b>{pl.solved}</b>
                        <small>solved</small>
                      </div>
                      {hasSplit ? (
                        <div className="pc-split">
                          <div className="pc-bar" aria-hidden="true">
                            <i className="easy" style={{ width: `${((pl.easy ?? 0) / sum) * 100}%` }} />
                            <i className="med" style={{ width: `${((pl.medium ?? 0) / sum) * 100}%` }} />
                            <i className="hard" style={{ width: `${((pl.hard ?? 0) / sum) * 100}%` }} />
                          </div>
                          <span>E {pl.easy ?? 0} · M {pl.medium ?? 0} · H {pl.hard ?? 0}</span>
                        </div>
                      ) : (
                        <div className="pc-split empty">
                          <span>{pl.contests} contest{pl.contests === 1 ? "" : "s"} recorded</span>
                        </div>
                      )}
                      <div className="pc-foot">
                        {pl.rating !== null ? (
                          <span>Rating {pl.rating}{pl.maxRating && pl.maxRating !== pl.rating ? ` (max ${pl.maxRating})` : ""}</span>
                        ) : pl.maxStreak ? (
                          <span>Max streak {pl.maxStreak}d</span>
                        ) : (
                          <span>{pl.rank ?? "Active"}</span>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="cp-timestamp">
              <span>Daily snapshot · {formatShortDate(data.fetchedAt.slice(0, 10))}</span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
