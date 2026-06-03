"use client";
import { useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

interface Member {
  id: string;
  fullName: string;
}
interface Donation {
  id: string;
  amount: number;
  type: string;
  method: string;
  transactionDate: string;
  notes?: string;
  reference?: string;
  member: { fullName: string; email: string };
}
interface Stats {
  total: number;
  count: number;
  thisMonth: number;
  byType: any[];
}

const authHeader = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("access_token")}`,
});

const TYPE_MAP: any = {
  TITHES: "Perpuluhan",
  OFFERING: "Persembahan",
  PROJECT: "Proyek",
  OTHER: "Lainnya",
};
const METHOD_MAP: any = {
  CASH: "💵 Tunai",
  TRANSFER: "🏦 Transfer",
  QRIS: "📱 QRIS",
};

export default function DonationsPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    memberId: "",
    amount: "",
    type: "OFFERING",
    method: "CASH",
    reference: "",
    notes: "",
    transactionDate: new Date().toISOString().slice(0, 10),
  });
  const [uploading, setUploading] = useState(false);
  const [documents, setDocuments] = useState<any[]>([]);
  const [viewDoc, setViewDoc] = useState<any>(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const d2 = await fetch(`${API_URL}/donations/documents`, {
        headers: authHeader(),
      }).then((r) => r.json());
      setDocuments(d2.data || []);
      const [d, s, m] = await Promise.all([
        fetch(`${API_URL}/donations`, { headers: authHeader() }).then((r) =>
          r.json(),
        ),
        fetch(`${API_URL}/donations/stats`, { headers: authHeader() }).then(
          (r) => r.json(),
        ),
        fetch(`${API_URL}/members`, { headers: authHeader() }).then((r) =>
          r.json(),
        ),
      ]);
      setDonations(d.data || []);
      setStats(s.data || null);
      setMembers(m.data || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${API_URL}/donations`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(form),
      });
      setShowModal(false);
      setForm({
        memberId: "",
        amount: "",
        type: "OFFERING",
        method: "CASH",
        reference: "",
        notes: "",
        transactionDate: new Date().toISOString().slice(0, 10),
      });
      fetchAll();
    } catch {}
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus data persembahan ini?")) return;
    await fetch(`${API_URL}/donations/${id}`, {
      method: "DELETE",
      headers: authHeader(),
    });
    fetchAll();
  };

  const fmt = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "application/pdf",
    ];
    if (!allowed.includes(file.type)) {
      alert("Hanya file Excel (.xlsx) atau PDF yang diizinkan");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${API_URL}/donations/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("✅ Laporan berhasil diupload!");
      } else {
        alert("❌ " + (data.message || "Upload gagal"));
      }
    } catch {
      alert("❌ Upload gagal");
    }
    setUploading(false);
    e.target.value = "";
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
            💰 Persembahan
          </h1>
          <p
            style={{
              color: "#64748B",
              fontSize: "0.875rem",
              marginTop: "0.25rem",
            }}>
            {donations.length} transaksi
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <label style={{ cursor: "pointer" }}>
            <input
              type="file"
              accept=".xlsx,.xls,.pdf"
              style={{ display: "none" }}
              onChange={handleUpload}
            />
            <span
              className="btn-secondary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}>
              📤 Upload Laporan
            </span>
          </label>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            + Input Persembahan
          </button>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}>
          {[
            {
              label: "Total Persembahan",
              value: fmt(stats.total),
              icon: "💰",
              color: "#059669",
              bg: "#D1FAE5",
            },
            {
              label: "Bulan Ini",
              value: fmt(stats.thisMonth),
              icon: "📅",
              color: "#4F46E5",
              bg: "#EEF2FF",
            },
            {
              label: "Total Transaksi",
              value: stats.count,
              icon: "📋",
              color: "#D97706",
              bg: "#FEF3C7",
            },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div
                className="stat-icon"
                style={{ background: s.bg, fontSize: "1.5rem" }}>
                {s.icon}
              </div>
              <div>
                <div
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: "700",
                    color: s.color,
                  }}>
                  {s.value}
                </div>
                <div style={{ fontSize: "0.8125rem", color: "#64748B" }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* By Type */}
      {stats?.byType && stats.byType.length > 0 && (
        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <h3
            style={{
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: "1rem",
            }}>
            Breakdown per Tipe
          </h3>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {stats.byType.map((t: any) => (
              <div
                key={t.type}
                style={{
                  background: "#F8FAFC",
                  borderRadius: "10px",
                  padding: "0.875rem 1.25rem",
                  textAlign: "center",
                }}>
                <div
                  style={{
                    fontWeight: "700",
                    color: "#1E293B",
                    fontSize: "1.125rem",
                  }}>
                  {fmt(t._sum.amount)}
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "#64748B",
                    marginTop: "0.25rem",
                  }}>
                  {TYPE_MAP[t.type] || t.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Jemaat</th>
              <th>Jumlah</th>
              <th>Tipe</th>
              <th>Metode</th>
              <th>Tanggal</th>
              <th>Keterangan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    textAlign: "center",
                    padding: "2rem",
                    color: "#94A3B8",
                  }}>
                  Loading...
                </td>
              </tr>
            ) : donations.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    textAlign: "center",
                    padding: "2rem",
                    color: "#94A3B8",
                  }}>
                  Belum ada data persembahan
                </td>
              </tr>
            ) : (
              donations.map((d) => (
                <tr key={d.id}>
                  <td style={{ fontWeight: "500" }}>{d.member?.fullName}</td>
                  <td style={{ fontWeight: "700", color: "#059669" }}>
                    {fmt(d.amount)}
                  </td>
                  <td>
                    <span className="badge badge-blue">
                      {TYPE_MAP[d.type] || d.type}
                    </span>
                  </td>
                  <td style={{ color: "#64748B" }}>
                    {METHOD_MAP[d.method] || d.method}
                  </td>
                  <td style={{ color: "#64748B" }}>
                    {new Date(d.transactionDate).toLocaleDateString("id-ID", {
                      dateStyle: "medium",
                    })}
                  </td>
                  <td style={{ color: "#64748B", fontSize: "0.8125rem" }}>
                    {d.notes || "-"}
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(d.id)}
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
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Dokumen Upload */}
      <div className="card" style={{ marginTop: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}>
          <h3 style={{ fontWeight: "600", color: "#1E293B" }}>
            📂 Dokumen Laporan
          </h3>
          <span style={{ fontSize: "0.8125rem", color: "#64748B" }}>
            {documents.length} dokumen
          </span>
        </div>
        {documents.length === 0 ? (
          <p
            style={{
              color: "#94A3B8",
              textAlign: "center",
              padding: "1.5rem",
            }}>
            Belum ada dokumen diupload
          </p>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}>
            {documents.map((doc: any) => (
              <div
                key={doc.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.875rem",
                  background: "#F8FAFC",
                  borderRadius: "10px",
                  border: "1px solid #E2E8F0",
                }}>
                <div style={{ fontSize: "2rem" }}>
                  {doc.fileType === "pdf" ? "📄" : "📊"}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: "600",
                      color: "#1E293B",
                      fontSize: "0.9375rem",
                    }}>
                    {doc.fileName}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8125rem",
                      color: "#64748B",
                      marginTop: "0.25rem",
                    }}>
                    {new Date(doc.createdAt).toLocaleDateString("id-ID", {
                      dateStyle: "long",
                    })}
                  </div>
                </div>
                <button
                  onClick={() => setViewDoc(doc)}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "#4F46E5",
                    color: "#fff",
                    borderRadius: "8px",
                    fontSize: "0.8125rem",
                    fontWeight: "600",
                    border: "none",
                    cursor: "pointer",
                  }}>
                  Lihat
                </button>
              </div>
            ))}
          </div>
        )}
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
                Input Persembahan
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
                    Jemaat *
                  </label>
                  <select
                    className="input"
                    required
                    value={form.memberId}
                    onChange={(e) =>
                      setForm({ ...form, memberId: e.target.value })
                    }>
                    <option value="">-- Pilih jemaat --</option>
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.fullName}
                      </option>
                    ))}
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
                    Jumlah (Rp) *
                  </label>
                  <input
                    className="input"
                    type="number"
                    required
                    min="0"
                    placeholder="100000"
                    value={form.amount}
                    onChange={(e) =>
                      setForm({ ...form, amount: e.target.value })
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
                      <option value="OFFERING">Persembahan</option>
                      <option value="TITHES">Perpuluhan</option>
                      <option value="PROJECT">Proyek</option>
                      <option value="OTHER">Lainnya</option>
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
                      Metode
                    </label>
                    <select
                      className="input"
                      value={form.method}
                      onChange={(e) =>
                        setForm({ ...form, method: e.target.value })
                      }>
                      <option value="CASH">Tunai</option>
                      <option value="TRANSFER">Transfer Bank</option>
                      <option value="QRIS">QRIS</option>
                    </select>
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
                    Tanggal
                  </label>
                  <input
                    className="input"
                    type="date"
                    value={form.transactionDate}
                    onChange={(e) =>
                      setForm({ ...form, transactionDate: e.target.value })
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
                    Referensi / No. Transaksi
                  </label>
                  <input
                    className="input"
                    placeholder="Opsional"
                    value={form.reference}
                    onChange={(e) =>
                      setForm({ ...form, reference: e.target.value })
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
                    Catatan
                  </label>
                  <textarea
                    className="input"
                    rows={2}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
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
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewDoc && (
        <div className="modal-overlay" onClick={() => setViewDoc(null)}>
          <div
            className="modal"
            style={{
              width: "90vw",
              maxWidth: "900px",
              height: "85vh",
              padding: "1rem",
            }}
            onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}>
              <h3 style={{ fontWeight: "700", fontSize: "1rem" }}>
                {viewDoc.fileType === "pdf" ? "📄" : "📊"} {viewDoc.fileName}
              </h3>
              <button
                onClick={() => setViewDoc(null)}
                style={{
                  border: "none",
                  background: "none",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  color: "#64748B",
                }}>
                ✕
              </button>
            </div>
            {viewDoc.fileType === "pdf" ? (
              <iframe
                src={viewDoc.fileUrl}
                width="100%"
                height="100%"
                style={{ border: "none", borderRadius: "8px" }}
              />
            ) : (
              <iframe
                src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(viewDoc.fileUrl)}`}
                width="100%"
                height="100%"
                style={{ border: "none", borderRadius: "8px" }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
