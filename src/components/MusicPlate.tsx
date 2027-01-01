"use client";
import { useState } from "react";
import type { PlaylistData } from "@/lib/playlist";

export default function MusicPlate({ playlist }: { playlist: PlaylistData }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleTracks = showAll ? playlist.tracks : playlist.tracks.slice(0, 10);
  const activeTrack =
    (selectedId ? playlist.tracks.find((t) => t.id === selectedId) : null) ??
    playlist.tracks[0] ??
    null;

  const cueTrack = (id: string) => {
    setSelectedId(id);
    setPlaying(true);
  };

  const embedSrc = selectedId
    ? `https://www.youtube.com/embed/${selectedId}?list=${playlist.id}&autoplay=1&playsinline=1&rel=0`
    : `https://www.youtube.com/embed/videoseries?list=${playlist.id}&autoplay=1&playsinline=1&rel=0`;

  const coverThumb = activeTrack
    ? `https://i.ytimg.com/vi/${activeTrack.id}/hqdefault.jpg`
    : null;

  return (
    <section id="music" className="chapter vinyl-surface music-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar vinyl">
          <span className="chapter-code vinyl">PLATE 07 OF 08 / SOUND &amp; LISTENING</span>
          <span className="chapter-loc vinyl">PLAYLIST</span>
        </div>

        <div className="plate-header vinyl">
          <div>
            <p className="plate-kicker vinyl">
              <span>After Hours</span>
              <span>{playlist.title}</span>
              <span className="stamp-inline amber">Live Playlist</span>
            </p>
            <p className="plate-project-name vinyl">Music &amp; Taste</p>
            <h2 className="plate-question">What plays after midnight?</h2>
          </div>

          <a
            className="journal-btn vinyl-btn"
            href={playlist.url}
            target="_blank"
            rel="noreferrer"
          >
            Open Playlist on YouTube ↗
          </a>
        </div>

        <div className="music-grid">
          <div className="music-player-col">
            <div className="turntable-frame">
              <div className="turntable-bar">
                <span className="mono-label vinyl-amber">
                  {selectedId ? "Now Selected" : "Full Rotation"}
                </span>
                <span className="mono-label vinyl-muted">
                  {selectedId && activeTrack ? activeTrack.duration || "YouTube" : `${playlist.totalCount || "99+"} tracks`}
                </span>
              </div>

              <div className="player-aspect">
                {playing ? (
                  <iframe
                    key={embedSrc}
                    src={embedSrc}
                    width="100%"
                    height="100%"
                    title={activeTrack ? activeTrack.title : playlist.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      maxWidth: "none",
                      border: 0,
                      display: "block",
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <div
                    className="sleeve-facade"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  >
                    {coverThumb && (
                      <img
                        src={coverThumb}
                        alt=""
                        className="sleeve-bg"
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          maxWidth: "none",
                          objectFit: "cover",
                          objectPosition: "center",
                          display: "block",
                        }}
                      />
                    )}
                    <div className="sleeve-scrim" aria-hidden="true" />
                    <button
                      type="button"
                      className="sleeve-center"
                      onClick={() => setPlaying(true)}
                      aria-label={`Play ${activeTrack ? activeTrack.title : playlist.title}`}
                    >
                      <span className="vinyl-play-btn" aria-hidden="true">▶</span>
                      <span className="mono-label vinyl-amber">Play on YouTube</span>
                      <strong>{activeTrack ? activeTrack.title : playlist.title}</strong>
                      <small>{activeTrack?.channel || `${playlist.totalCount} tracks in rotation`}</small>
                    </button>
                  </div>
                )}
              </div>

              <div className="turntable-caption">
                <div>
                  <strong>{selectedId && activeTrack ? activeTrack.title : playlist.title}</strong>
                  <small>
                    {selectedId && activeTrack
                      ? activeTrack.channel || "YouTube playlist track"
                      : "Click Play or pick any record from the crate to cue it live."}
                  </small>
                </div>
                {(selectedId || playing) && (
                  <button
                    type="button"
                    className="cue-reset"
                    onClick={() => {
                      setSelectedId(null);
                      setPlaying(false);
                    }}
                  >
                    Reset sleeve
                  </button>
                )}
              </div>
            </div>
          </div>

          <aside className="music-crate-col" aria-label="Playlist track index">
            <div className="crate-head">
              <span className="mono-label vinyl-amber">The Crate · {playlist.title}</span>
              <span className="mono-label vinyl-muted">
                {playlist.tracks.length > 0 ? `Showing ${visibleTracks.length} of ${playlist.totalCount}` : "Live embed"}
              </span>
            </div>

            {playlist.tracks.length > 0 ? (
              <>
                <ol className="track-ledger">
                  {visibleTracks.map((track, idx) => {
                    const isActive = selectedId === track.id;
                    return (
                      <li key={track.id} className={isActive ? "active" : ""}>
                        <button type="button" onClick={() => cueTrack(track.id)}>
                          <span className="tr-num">{String(idx + 1).padStart(2, "0")}</span>
                          <span className="tr-body">
                            <strong>{track.title}</strong>
                            <small>{track.channel}</small>
                          </span>
                          <span className="tr-dur">{track.duration || "—"}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {playlist.tracks.length > 10 && (
                  <div className="crate-actions">
                    <button
                      type="button"
                      className="crate-more"
                      onClick={() => setShowAll((v) => !v)}
                    >
                      {showAll ? "Show fewer tracks ↑" : `Show more from crate (+${playlist.tracks.length - 10}) ↓`}
                    </button>
                    <a href={playlist.url} target="_blank" rel="noreferrer">
                      All {playlist.totalCount} tracks on YouTube ↗
                    </a>
                  </div>
                )}
              </>
            ) : (
              <div className="crate-empty">
                <p>Live track list preview is temporarily unavailable. Use the embedded player or open the playlist directly on YouTube.</p>
                <a href={playlist.url} target="_blank" rel="noreferrer" className="journal-btn vinyl-btn">
                  Launch on YouTube ↗
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
