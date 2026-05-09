"use client";
import { useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: string;
  priority: number;
  publishDate: string;
  expiryDate?: string;
  isPublished: boolean;
}

const authHeader = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("access_token")}`,
});

const TYPE_MAP: any = {
  INFO: { label: "Info", color: "#4F46E5", bg: "#EEF2FF" },
  EVENT: { label: "Event", color: "#7C3AED", bg: "#F5F3FF" },
  WARNING: { label: "Peringatan", color: "#D97706", bg: "#FEF3C7" },
  URGENT: { label: "Urgent", color: "#DC2626", bg: "#FEE2E2" },
};

export default function AnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [form, setForm] = useState({
    title: "",
    content: "",
    type: "INFO",
    priority: "0",
    publishDate: "",
    expiryDate: "",
    isPublished: true,
  });

  const fetch_ = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/announcements`, {
        headers: authHeader(),
      });
      const data = await res.json();
      setItems(data.data || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetch_();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({
      title: "",
      content: "",
      type: "INFO",
      priority: "0",
      publishDate: "",
      expiryDate: "",
      isPublished: true,
    });
    setShowModal(true);
  };

  const openEdit = (a: Announcement) => {
    setEditing(a);
    setForm({
      title: a.title,
      content: a.content,
      type: a.type,
      priority: String(a.priority),
      publishDate: a.publishDate?.slice(0, 16) || "",
      expiryDate: a.expiryDate?.slice(0, 16) || "",
      isPublished: a.isPublished,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await fetch(`${API_URL}/announcements/${editing.id}`, {
          method: "PATCH",
          headers: authHeader(),
          body: JSON.stringify(form),
        });
      } else {
        await fetch(`${API_URL}/announcements`, {
          method: "POST",
          headers: authHeader(),
          body: JSON.stringify(form),
        });
      }
      setShowModal(false);
      fetch_();
    } catch {}
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pengumuman ini?")) return;
    await fetch(`${API_URL}/announcements/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    });
    fetch_();
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}>
        <div>
          <h1
            style={{ fontSize: "1.5rem", fontWeight: "700", color: "#1E293B" }}>
            📢 Pengumuman
          </h1>
          <p
            style={{
              color: "#64748B",
              fontSize: "0.875rem",
              marginTop: "0.25rem",
            }}>
            {items.length} pengumuman
          </p>
        </div>
        <button className="btn-primary" onClick={openAdd}>
          + Buat Pengumuman
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "1rem",
        }}>
        {loading ? (
          <p style={{ color: "#94A3B8" }}>Loading...</p>
        ) : items.length === 0 ? (
          <p
            style={{
              color: "#94A3B8",
              gridColumn: "1/-1",
              textAlign: "center",
              padding: "3rem",
            }}>
            Belum ada pengumuman.
          </p>
        ) : (
          items.map((a) => {
            const type = TYPE_MAP[a.type] || TYPE_MAP.INFO;
            return (
              <div
                key={a.id}
                className="card"
                style={{ borderLeft: `4px solid ${type.color}` }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.75rem",
                  }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                    }}>
                    <span
                      style={{
                        padding: "0.2rem 0.625rem",
                        borderRadius: "20px",
                        background: type.bg,
                        color: type.color,
                        fontSize: "0.75rem",
                        fontWeight: "600",
                      }}>
                      {type.label}
                    </span>
                    <span
                      style={{
                        padding: "0.2rem 0.625rem",
                        borderRadius: "20px",
                        background: a.isPublished ? "#D1FAE5" : "#FEE2E2",
                        color: a.isPublished ? "#065F46" : "#991B1B",
                        fontSize: "0.75rem",
                        fontWeight: "600",
                      }}>
                      {a.isPublished ? "Dipublikasi" : "Draft"}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "0.375rem" }}>
                    <button
                      className="btn-secondary"
                      style={{ padding: "0.2rem 0.5rem", fontSize: "0.75rem" }}
                      onClick={() => openEdit(a)}>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(a.id)}
                      style={{
                        padding: "0.2rem 0.5rem",
                        fontSize: "0.75rem",
                        background: "#FEE2E2",
                        color: "#DC2626",
                        border: "1px solid #FCA5A5",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}>
                      Hapus
                    </button>
                  </div>
                </div>
                <h3
                  style={{
                    fontWeight: "600",
                    color: "#1E293B",
                    marginBottom: "0.5rem",
                  }}>
                  {a.title}
                </h3>
                <p
                  style={{
                    color: "#64748B",
                    fontSize: "0.875rem",
                    lineHeight: "1.5",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}>
                  {a.content}
                </p>
                <div
                  style={{
                    marginTop: "0.75rem",
                    fontSize: "0.75rem",
                    color: "#94A3B8",
                  }}>
                  {new Date(a.publishDate).toLocaleDateString("id-ID", {
                    dateStyle: "long",
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1.25rem",
              }}>
              <h2 style={{ fontSize: "1.125rem", fontWeight: "700" }}>
                {editing ? "Edit Pengumuman" : "Buat Pengumuman"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  border: "none",
                  background: "none",
                  fontSize: "1.25rem",
                  cursor: "pointer",
                  color: "#64748B",
                }}>
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit}>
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
                    Judul *
                  </label>
                  <input
                    className="input"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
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
                    Isi Pengumuman *
                  </label>
                  <textarea
                    className="input"
                    rows={5}
                    required
                    value={form.content}
                    onChange={(e) =>
                      setForm({ ...form, content: e.target.value })
                    }
                  />
                </div>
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
                      Tipe
                    </label>
                    <select
                      className="input"
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }>
                      <option value="INFO">Info</option>
                      <option value="EVENT">Event</option>
                      <option value="WARNING">Peringatan</option>
                      <option value="URGENT">Urgent</option>
                    </select>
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
                      Prioritas
                    </label>
                    <input
                      className="input"
                      type="number"
                      min="0"
                      max="10"
                      value={form.priority}
                      onChange={(e) =>
                        setForm({ ...form, priority: e.target.value })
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
                      Tanggal Publish
                    </label>
                    <input
                      className="input"
                      type="datetime-local"
                      value={form.publishDate}
                      onChange={(e) =>
                        setForm({ ...form, publishDate: e.target.value })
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
                      Tanggal Kadaluarsa
                    </label>
                    <input
                      className="input"
                      type="datetime-local"
                      value={form.expiryDate}
                      onChange={(e) =>
                        setForm({ ...form, expiryDate: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}>
                  <input
                    type="checkbox"
                    id="pub"
                    checked={form.isPublished}
                    onChange={(e) =>
                      setForm({ ...form, isPublished: e.target.checked })
                    }
                  />
                  <label
                    htmlFor="pub"
                    style={{ fontSize: "0.875rem", color: "#374151" }}>
                    Publikasikan sekarang
                  </label>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  marginTop: "1.25rem",
                  justifyContent: "flex-end",
                }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowModal(false)}>
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  {editing ? "Simpan" : "Buat"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
