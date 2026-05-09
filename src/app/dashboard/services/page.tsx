"use client";
import { useState, useEffect } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

interface Service {
  id: string;
  name: string;
  description?: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  location?: string;
  isActive: boolean;
}

const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const DAYS_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const authHeader = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("access_token")}`,
});

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    dayOfWeek: "0",
    startTime: "08:00",
    endTime: "10:00",
    location: "",
  });

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/services`, { headers: authHeader() });
      const data = await res.json();
      setServices(data.data || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: "",
      description: "",
      dayOfWeek: "0",
      startTime: "08:00",
      endTime: "10:00",
      location: "",
    });
    setShowModal(true);
  };

  const openEdit = (s: Service) => {
    setEditing(s);
    setForm({
      name: s.name,
      description: s.description || "",
      dayOfWeek: String(s.dayOfWeek),
      startTime: s.startTime,
      endTime: s.endTime,
      location: s.location || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await fetch(`${API_URL}/services/${editing.id}`, {
          method: "PATCH",
          headers: authHeader(),
          body: JSON.stringify(form),
        });
      } else {
        await fetch(`${API_URL}/services`, {
          method: "POST",
          headers: authHeader(),
          body: JSON.stringify(form),
        });
      }
      setShowModal(false);
      fetchServices();
    } catch {}
  };

  const toggleActive = async (s: Service) => {
    await fetch(`${API_URL}/services/${s.id}`, {
      method: "PATCH",
      headers: authHeader(),
      body: JSON.stringify({ ...s, isActive: !s.isActive }),
    });
    fetchServices();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus jadwal ini?")) return;
    await fetch(`${API_URL}/services/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    });
    fetchServices();
  };

  // Group by day
  const byDay = DAYS.map((day, idx) => ({
    day,
    idx,
    services: services.filter((s) => s.dayOfWeek === idx),
  })).filter((d) => d.services.length > 0);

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
            📅 Jadwal Ibadah
          </h1>
          <p
            style={{
              color: "#64748B",
              fontSize: "0.875rem",
              marginTop: "0.25rem",
            }}>
            {services.filter((s) => s.isActive).length} ibadah aktif
          </p>
        </div>
        <button className="btn-primary" onClick={openAdd}>
          + Tambah Jadwal
        </button>
      </div>

      {/* Weekly calendar view */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "0.5rem",
          marginBottom: "1.5rem",
        }}>
        {DAYS.map((day, idx) => {
          const dayServices = services.filter((s) => s.dayOfWeek === idx);
          return (
            <div
              key={idx}
              style={{
                background: dayServices.length > 0 ? "white" : "#F8FAFC",
                borderRadius: "10px",
                border: `1px solid ${dayServices.length > 0 ? "#E2E8F0" : "#F1F5F9"}`,
                padding: "0.75rem",
                minHeight: "120px",
              }}>
              <div
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: "700",
                  color: idx === 0 ? "#DC2626" : "#64748B",
                  marginBottom: "0.5rem",
                }}>
                {day}
              </div>
              {dayServices.map((s) => (
                <div
                  key={s.id}
                  onClick={() => openEdit(s)}
                  style={{
                    background: s.isActive ? "#EEF2FF" : "#F1F5F9",
                    borderRadius: "6px",
                    padding: "0.375rem 0.5rem",
                    marginBottom: "0.25rem",
                    cursor: "pointer",
                    borderLeft: `3px solid ${s.isActive ? "#4F46E5" : "#CBD5E1"}`,
                  }}>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      color: s.isActive ? "#4F46E5" : "#94A3B8",
                    }}>
                    {s.name}
                  </div>
                  <div style={{ fontSize: "0.6875rem", color: "#94A3B8" }}>
                    {s.startTime} - {s.endTime}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* List view */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Nama Ibadah</th>
              <th>Hari</th>
              <th>Waktu</th>
              <th>Lokasi</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: "2rem",
                    color: "#94A3B8",
                  }}>
                  Loading...
                </td>
              </tr>
            ) : services.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: "2rem",
                    color: "#94A3B8",
                  }}>
                  Belum ada jadwal ibadah
                </td>
              </tr>
            ) : (
              services.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div style={{ fontWeight: "600", color: "#1E293B" }}>
                      {s.name}
                    </div>
                    {s.description && (
                      <div style={{ fontSize: "0.8125rem", color: "#64748B" }}>
                        {s.description}
                      </div>
                    )}
                  </td>
                  <td>
                    <span
                      style={{
                        padding: "0.25rem 0.625rem",
                        borderRadius: "20px",
                        background: s.dayOfWeek === 0 ? "#FEE2E2" : "#EEF2FF",
                        color: s.dayOfWeek === 0 ? "#DC2626" : "#4F46E5",
                        fontSize: "0.8125rem",
                        fontWeight: "600",
                      }}>
                      {DAYS[s.dayOfWeek]}
                    </span>
                  </td>
                  <td style={{ color: "#64748B" }}>
                    {s.startTime} - {s.endTime}
                  </td>
                  <td style={{ color: "#64748B" }}>{s.location || "-"}</td>
                  <td>
                    <button
                      onClick={() => toggleActive(s)}
                      style={{
                        padding: "0.25rem 0.625rem",
                        borderRadius: "20px",
                        border: "none",
                        cursor: "pointer",
                        background: s.isActive ? "#D1FAE5" : "#FEE2E2",
                        color: s.isActive ? "#065F46" : "#991B1B",
                        fontSize: "0.8125rem",
                        fontWeight: "500",
                      }}>
                      {s.isActive ? "✓ Aktif" : "✗ Nonaktif"}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "0.375rem" }}>
                      <button
                        className="btn-secondary"
                        style={{
                          padding: "0.25rem 0.625rem",
                          fontSize: "0.8125rem",
                        }}
                        onClick={() => openEdit(s)}>
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        style={{
                          padding: "0.25rem 0.625rem",
                          background: "#FEE2E2",
                          color: "#DC2626",
                          border: "1px solid #FCA5A5",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "0.8125rem",
                        }}>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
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
                {editing ? "Edit Jadwal" : "Tambah Jadwal Ibadah"}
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
                    Nama Ibadah *
                  </label>
                  <input
                    className="input"
                    required
                    placeholder="Ibadah Minggu Pagi"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                    Deskripsi
                  </label>
                  <input
                    className="input"
                    placeholder="Deskripsi singkat..."
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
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
                    Hari *
                  </label>
                  <div
                    style={{
                      display: "flex",
                      gap: "0.375rem",
                      flexWrap: "wrap",
                    }}>
                    {DAYS.map((day, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, dayOfWeek: String(idx) })
                        }
                        style={{
                          padding: "0.375rem 0.75rem",
                          borderRadius: "8px",
                          border: "none",
                          cursor: "pointer",
                          background:
                            form.dayOfWeek === String(idx)
                              ? "#4F46E5"
                              : "#F1F5F9",
                          color:
                            form.dayOfWeek === String(idx)
                              ? "white"
                              : "#64748B",
                          fontWeight: "500",
                          fontSize: "0.875rem",
                        }}>
                        {day}
                      </button>
                    ))}
                  </div>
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
                      Mulai *
                    </label>
                    <input
                      className="input"
                      type="time"
                      required
                      value={form.startTime}
                      onChange={(e) =>
                        setForm({ ...form, startTime: e.target.value })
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
                      Selesai *
                    </label>
                    <input
                      className="input"
                      type="time"
                      required
                      value={form.endTime}
                      onChange={(e) =>
                        setForm({ ...form, endTime: e.target.value })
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
                    Lokasi
                  </label>
                  <input
                    className="input"
                    placeholder="Gedung Utama, Ruang Serbaguna, dll"
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                  />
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
                  {editing ? "Simpan" : "Tambah Jadwal"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
