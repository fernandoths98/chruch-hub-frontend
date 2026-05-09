"use client";
import { useState, useEffect, useRef } from "react";

const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
const CHANNEL_ID = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
}
interface ChordResult {
  title: string;
  url: string;
  source: "jrchord" | "suaranafiri";
}
interface SongDetail {
  video?: Video;
  lyrics: string;
  chords: string;
  key: string;
  bpm: string;
}

export default function MusicPage() {
  const [search, setSearch] = useState("");
  const [videos, setVideos] = useState<Video[]>([]);
  const [chordResults, setChordResults] = useState<{
    jrchord: ChordResult[];
    suaranafiri: ChordResult[];
  }>({ jrchord: [], suaranafiri: [] });
  const [loading, setLoading] = useState(false);
  const [loadingChord, setLoadingChord] = useState(false);
  const [selected, setSelected] = useState<Video | null>(null);
  const [tab, setTab] = useState<"player" | "lyrics" | "chords">("player");
  const [songDetail, setSongDetail] = useState<SongDetail>({
    lyrics: "",
    chords: "",
    key: "",
    bpm: "",
  });
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState({
    lyrics: "",
    chords: "",
    key: "",
    bpm: "",
  });
  const [savedSongs, setSavedSongs] = useState<
    Record<string, SongDetail & { video: Video }>
  >({});
  const [searchMode, setSearchMode] = useState<"youtube" | "chord">("youtube");
  const searchTimeout = useRef<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("musicbox_songs");
    if (saved) setSavedSongs(JSON.parse(saved));
  }, []);

  const saveSong = (videoId: string, detail: SongDetail & { video: Video }) => {
    const updated = { ...savedSongs, [videoId]: detail };
    setSavedSongs(updated);
    localStorage.setItem("musicbox_songs", JSON.stringify(updated));
  };

  const searchYouTube = async (query: string) => {
    if (!query.trim()) {
      setVideos([]);
      return;
    }
    setLoading(true);
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&q=${encodeURIComponent(query)}&type=video&maxResults=15&key=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.items) {
        setVideos(
          data.items.map((item: any) => ({
            id: item.id.videoId,
            title: item.snippet.title,
            thumbnail: item.snippet.thumbnails.medium.url,
          })),
        );
      }
    } catch {}
    setLoading(false);
  };

  const searchChord = async (query: string) => {
    if (!query.trim()) {
      setChordResults({ jrchord: [], suaranafiri: [] });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/songs/search?q=${encodeURIComponent(query)}`,
      );
      const data = await res.json();
      setChordResults(data.data || { jrchord: [], suaranafiri: [] });
    } catch {}
    setLoading(false);
  };

  const handleSearch = (val: string) => {
    setSearch(val);
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      if (searchMode === "youtube") searchYouTube(val);
      else searchChord(val);
    }, 600);
  };

  const handleModeChange = (mode: "youtube" | "chord") => {
    setSearchMode(mode);
    setVideos([]);
    setChordResults({ jrchord: [], suaranafiri: [] });
    if (search) {
      clearTimeout(searchTimeout.current);
      searchTimeout.current = setTimeout(() => {
        if (mode === "youtube") searchYouTube(search);
        else searchChord(search);
      }, 300);
    }
  };

  const selectVideo = (video: Video) => {
  setSelected(video);
  setTab('player');
  const existing = savedSongs[video.id];
  if (existing) {
    setSongDetail(existing);
    setEditForm({ lyrics: existing.lyrics, chords: existing.chords, key: existing.key, bpm: existing.bpm });
  } else {
    setSongDetail({ lyrics: '', chords: '', key: '', bpm: '' });
    setEditForm({ lyrics: '', chords: '', key: '', bpm: '' });
  }
  setEditMode(false);

  // Pakai keyword search YouTube yang sudah diketik user
  setSearchMode('chord');
  setChordResults({ jrchord: [], suaranafiri: [] });
  if (search.trim()) {
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => searchChord(search), 300);
  }
};

  const fetchChord = async (url: string) => {
    if (!selected) return alert("Pilih lagu YouTube dulu");
    setLoadingChord(true);
    try {
      const res = await fetch(
        `${API_URL}/songs/chord?url=${encodeURIComponent(url)}`,
      );
      const data = await res.json();
      if (data.data) {
        const newDetail = {
          ...songDetail,
          chords: data.data.chord || "",
          lyrics: data.data.lyrics || songDetail.lyrics,
        };
        setSongDetail(newDetail);
        setEditForm({
          ...editForm,
          chords: data.data.chord || "",
          lyrics: data.data.lyrics || editForm.lyrics,
        });
        saveSong(selected.id, { ...newDetail, video: selected });
        setTab("chords");
        alert("✅ Chord berhasil diambil!");
      }
    } catch {
      alert("Gagal mengambil chord");
    }
    setLoadingChord(false);
  };

  const handleSave = () => {
    if (!selected) return;
    const detail = { ...editForm, video: selected };
    setSongDetail(editForm);
    saveSong(selected.id, detail);
    setEditMode(false);
    alert("✅ Tersimpan!");
  };

  const openPresenter = () => {
    if (!songDetail?.lyrics) return alert("Tambahkan lirik terlebih dahulu");
    const win = window.open("", "_blank");
    if (!win) return;
    win.document
      .write(`<!DOCTYPE html><html><head><title>${selected?.title}</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{background:#000;color:#fff;font-family:Arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:2rem}h1{font-size:1.75rem;color:#FFD700;margin-bottom:2rem;text-align:center}.lyrics{font-size:2.5rem;text-align:center;line-height:2;white-space:pre-wrap;max-width:900px}.nav{position:fixed;bottom:2rem;display:flex;gap:1rem}button{background:rgba(255,255,255,0.2);color:white;border:1px solid rgba(255,255,255,0.3);padding:0.75rem 1.5rem;border-radius:8px;cursor:pointer;font-size:1rem}</style>
    </head><body>
    <h1>${selected?.title}</h1>
    <div class="lyrics">${songDetail.lyrics.replace(/\n/g, "<br>")}</div>
    <div class="nav"><button onclick="window.close()">✕ Tutup</button></div>
    <script>document.addEventListener('keydown',e=>{if(e.key==='Escape')window.close()});</script>
    </body></html>`);
    win.document.close();
  };

  const totalChordResults =
    chordResults.jrchord.length + chordResults.suaranafiri.length;

  return (
    <div
      style={{ display: "flex", gap: "1rem", height: "calc(100vh - 100px)" }}>
      <div
        style={{
          width: "300px",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}>
        <h1
          style={{ fontSize: "1.25rem", fontWeight: "700", color: "#1E293B" }}>
          🎵 Music Box
        </h1>

        <div
          style={{
            display: "flex",
            background: "#F1F5F9",
            borderRadius: "10px",
            padding: "3px",
          }}>
          {(["youtube", "chord"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => handleModeChange(mode)}
              style={{
                flex: 1,
                padding: "0.375rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                background: searchMode === mode ? "white" : "transparent",
                color: searchMode === mode ? "#4F46E5" : "#64748B",
                fontWeight: "500",
                fontSize: "0.8125rem",
                boxShadow:
                  searchMode === mode ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
              }}>
              {mode === "youtube" ? "▶ YouTube" : "🎸 Chord"}
            </button>
          ))}
        </div>

        <div>
          <input
            className="input"
            placeholder={
              searchMode === "youtube"
                ? "🔍 Cari lagu (KJ 1, NKB 23...)"
                : "🔍 Cari chord/lirik..."
            }
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <p
            style={{
              fontSize: "0.75rem",
              color: "#94A3B8",
              marginTop: "0.375rem",
            }}>
            {searchMode === "youtube"
              ? "Channel: Musik Box Gereja"
              : "JRChord + Suara Nafiri (KJ/NKB/PKJ)"}
          </p>
        </div>

        {!search && Object.keys(savedSongs).length > 0 && (
          <div>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: "600",
                color: "#64748B",
                marginBottom: "0.5rem",
                textTransform: "uppercase",
              }}>
              Tersimpan ({Object.keys(savedSongs).length})
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.375rem",
                overflowY: "auto",
                maxHeight: "250px",
              }}>
              {Object.values(savedSongs).map((s) => (
                <button
                  key={s.video.id}
                  onClick={() => selectVideo(s.video)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.625rem",
                    padding: "0.5rem",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    background:
                      selected?.id === s.video.id ? "#EEF2FF" : "white",
                    textAlign: "left",
                  }}>
                  <img
                    src={s.video.thumbnail}
                    alt=""
                    style={{
                      width: "48px",
                      height: "36px",
                      borderRadius: "4px",
                      objectFit: "cover",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      color: "#1E293B",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}>
                    {s.video.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {search && (
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}>
            {loading ? (
              <p
                style={{
                  color: "#94A3B8",
                  textAlign: "center",
                  padding: "1rem",
                }}>
                Mencari...
              </p>
            ) : searchMode === "youtube" ? (
              videos.length === 0 ? (
                <p
                  style={{
                    color: "#94A3B8",
                    textAlign: "center",
                    padding: "1rem",
                  }}>
                  Tidak ditemukan
                </p>
              ) : (
                videos.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => selectVideo(v)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.625rem",
                      padding: "0.5rem",
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      background: selected?.id === v.id ? "#EEF2FF" : "white",
                      textAlign: "left",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    }}>
                    <img
                      src={v.thumbnail}
                      alt=""
                      style={{
                        width: "64px",
                        height: "48px",
                        borderRadius: "6px",
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.8125rem",
                        color: "#1E293B",
                        lineHeight: "1.4",
                      }}>
                      {v.title}
                    </span>
                  </button>
                ))
              )
            ) : totalChordResults === 0 ? (
              <p
                style={{
                  color: "#94A3B8",
                  textAlign: "center",
                  padding: "1rem",
                }}>
                Tidak ditemukan
              </p>
            ) : (
              <>
                {chordResults.suaranafiri.length > 0 && (
                  <div>
                    <p
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: "700",
                        color: "#059669",
                        textTransform: "uppercase",
                        marginBottom: "0.375rem",
                      }}>
                      📖 KJ / NKB / PKJ
                    </p>
                    {chordResults.suaranafiri.map((c) => (
                      <button
                        key={c.url}
                        onClick={() => {
                          if ((c as any).isExternal) {
                            window.open(c.url, "_blank");
                          } else {
                            fetchChord(c.url);
                          }
                        }}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          padding: "0.5rem",
                          width: "100%",
                          borderRadius: "8px",
                          border: "1px solid #D1FAE5",
                          cursor: "pointer",
                          background: "#F0FDF4",
                          textAlign: "left",
                          marginBottom: "0.25rem",
                        }}>
                        <span>{c.title}</span>
                        <span style={{ fontSize: "0.7rem", color: "#6EE7B7" }}>
                          {(c as any).isExternal
                            ? "Buka di tab baru →"
                            : "Klik → ambil chord + lirik"}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {chordResults.jrchord.length > 0 && (
                  <div>
                    <p
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: "700",
                        color: "#7C3AED",
                        textTransform: "uppercase",
                        marginBottom: "0.375rem",
                      }}>
                      🎸 Rohani Modern
                    </p>
                    {chordResults.jrchord.map((c) => (
                      <button
                        key={c.url}
                        onClick={() => fetchChord(c.url)}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          padding: "0.5rem",
                          width: "100%",
                          borderRadius: "8px",
                          border: "1px solid #EDE9FE",
                          cursor: "pointer",
                          background: "#F5F3FF",
                          textAlign: "left",
                          marginBottom: "0.25rem",
                        }}>
                        <span
                          style={{
                            fontSize: "0.8125rem",
                            fontWeight: "500",
                            color: "#5B21B6",
                          }}>
                          {c.title}
                        </span>
                        <span style={{ fontSize: "0.7rem", color: "#C4B5FD" }}>
                          Klik → ambil chord
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          overflow: "hidden",
        }}>
        {!selected ? (
          <div
            className="card"
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "0.875rem",
            }}>
            <div style={{ fontSize: "3.5rem" }}>🎵</div>
            <p
              style={{
                color: "#1E293B",
                fontWeight: "700",
                fontSize: "1.125rem",
              }}>
              Cara Pakai Music Box
            </p>
            <div
              style={{
                background: "#F8FAFC",
                borderRadius: "12px",
                padding: "1.25rem",
                maxWidth: "420px",
                width: "100%",
              }}>
              {[
                {
                  step: "1",
                  text: "▶ Cari lagu di YouTube → klik untuk play video",
                },
                {
                  step: "2",
                  text: "🎸 Tab Chord → cari nama lagu → klik untuk ambil otomatis",
                },
                { step: "3", text: "📄 Edit lirik manual jika perlu" },
                { step: "4", text: "📺 Presenter → fullscreen di proyektor" },
              ].map((item) => (
                <div
                  key={item.step}
                  style={{
                    display: "flex",
                    gap: "0.75rem",
                    alignItems: "flex-start",
                    marginBottom: "0.625rem",
                  }}>
                  <div
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: "#4F46E5",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      flexShrink: 0,
                    }}>
                    {item.step}
                  </div>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "#374151",
                      lineHeight: "1.5",
                    }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
              <div>
                <h2
                  style={{
                    fontWeight: "700",
                    color: "#1E293B",
                    fontSize: "1rem",
                  }}>
                  {selected.title}
                </h2>
                <div
                  style={{
                    display: "flex",
                    gap: "0.375rem",
                    marginTop: "0.25rem",
                  }}>
                  {songDetail.key && (
                    <span className="badge badge-blue">
                      Key: {songDetail.key}
                    </span>
                  )}
                  {songDetail.bpm && (
                    <span className="badge badge-purple">
                      BPM: {songDetail.bpm}
                    </span>
                  )}
                  {savedSongs[selected.id] && (
                    <span className="badge badge-green">✓ Tersimpan</span>
                  )}
                  {loadingChord && (
                    <span className="badge badge-yellow">⏳ Mengambil...</span>
                  )}
                </div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button
                  className="btn-secondary"
                  onClick={openPresenter}
                  style={{ fontSize: "0.8125rem" }}>
                  📺 Presenter
                </button>
                <button
                  className="btn-primary"
                  onClick={() => setEditMode(!editMode)}
                  style={{ fontSize: "0.8125rem" }}>
                  {editMode ? "✕ Batal" : "✏️ Edit"}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.375rem" }}>
              {(["player", "lyrics", "chords"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    padding: "0.375rem 0.875rem",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    background: tab === t ? "#4F46E5" : "white",
                    color: tab === t ? "white" : "#64748B",
                    fontWeight: "500",
                    fontSize: "0.8125rem",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                  }}>
                  {t === "player"
                    ? "▶ Player"
                    : t === "lyrics"
                      ? "📄 Lirik"
                      : "🎸 Chord"}
                </button>
              ))}
            </div>

            <div
              className="card"
              style={{ flex: 1, overflow: "auto", padding: "1rem" }}>
              {tab === "player" && (
                <div
                  style={{
                    position: "relative",
                    paddingBottom: "56.25%",
                    height: 0,
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${selected.id}?autoplay=1`}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: "none",
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {tab === "lyrics" &&
                (editMode ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.875rem",
                    }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.75rem",
                      }}>
                      <div>
                        <label
                          style={{
                            display: "block",
                            fontSize: "0.8125rem",
                            fontWeight: "500",
                            color: "#374151",
                            marginBottom: "0.375rem",
                          }}>
                          Key
                        </label>
                        <input
                          className="input"
                          placeholder="C, D, G..."
                          value={editForm.key}
                          onChange={(e) =>
                            setEditForm({ ...editForm, key: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label
                          style={{
                            display: "block",
                            fontSize: "0.8125rem",
                            fontWeight: "500",
                            color: "#374151",
                            marginBottom: "0.375rem",
                          }}>
                          BPM
                        </label>
                        <input
                          className="input"
                          placeholder="80, 120..."
                          value={editForm.bpm}
                          onChange={(e) =>
                            setEditForm({ ...editForm, bpm: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: "500",
                          color: "#374151",
                          marginBottom: "0.375rem",
                        }}>
                        Lirik
                      </label>
                      <textarea
                        className="input"
                        rows={14}
                        value={editForm.lyrics}
                        onChange={(e) =>
                          setEditForm({ ...editForm, lyrics: e.target.value })
                        }
                        style={{
                          fontFamily: "monospace",
                          fontSize: "0.875rem",
                        }}
                      />
                    </div>
                    <button className="btn-primary" onClick={handleSave}>
                      💾 Simpan
                    </button>
                  </div>
                ) : songDetail.lyrics ? (
                  <pre
                    style={{
                      whiteSpace: "pre-wrap",
                      fontFamily: "inherit",
                      fontSize: "1.125rem",
                      lineHeight: "2.2",
                      color: "#1E293B",
                    }}>
                    {songDetail.lyrics}
                  </pre>
                ) : (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "3rem",
                      color: "#94A3B8",
                    }}>
                    <p style={{ fontSize: "2rem" }}>📄</p>
                    <p style={{ fontWeight: "500", marginTop: "0.75rem" }}>
                      Belum ada lirik
                    </p>
                    <button
                      className="btn-primary"
                      style={{ marginTop: "1rem" }}
                      onClick={() => setEditMode(true)}>
                      + Tambah Manual
                    </button>
                  </div>
                ))}

              {tab === "chords" &&
                (editMode ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.875rem",
                    }}>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.8125rem",
                          fontWeight: "500",
                          color: "#374151",
                          marginBottom: "0.375rem",
                        }}>
                        Chord
                      </label>
                      <textarea
                        className="input"
                        rows={14}
                        value={editForm.chords}
                        onChange={(e) =>
                          setEditForm({ ...editForm, chords: e.target.value })
                        }
                        style={{
                          fontFamily: "monospace",
                          fontSize: "0.875rem",
                        }}
                      />
                    </div>
                    <button className="btn-primary" onClick={handleSave}>
                      💾 Simpan
                    </button>
                  </div>
                ) : songDetail.chords ? (
                  <pre
                    style={{
                      whiteSpace: "pre-wrap",
                      fontFamily: "monospace",
                      fontSize: "0.9375rem",
                      lineHeight: "2",
                      color: "#1E293B",
                    }}>
                    {songDetail.chords}
                  </pre>
                ) : (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "3rem",
                      color: "#94A3B8",
                    }}>
                    <p style={{ fontSize: "2rem" }}>🎸</p>
                    <p style={{ fontWeight: "500", marginTop: "0.75rem" }}>
                      Belum ada chord
                    </p>
                    <p style={{ fontSize: "0.875rem", marginTop: "0.375rem" }}>
                      Cari di sidebar → tab 🎸 Chord
                    </p>
                    <button
                      className="btn-secondary"
                      style={{ marginTop: "1rem" }}
                      onClick={() => setEditMode(true)}>
                      + Tambah Manual
                    </button>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
