"use client";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/auth.store";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const authHeader = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("access_token")}`,
});

const fmt = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/analytics/dashboard`, { headers: authHeader() })
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
        }}>
        <div style={{ textAlign: "center", color: "#94A3B8" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⏳</div>
          <p>Memuat dashboard...</p>
        </div>
      </div>
    );

  const statCards = [
    {
      label: "Total Jemaat",
      value: data?.totalMembers || 0,
      icon: "👥",
      color: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      label: "Jemaat Aktif",
      value: data?.activeMembers || 0,
      icon: "✅",
      color: "#059669",
      bg: "#D1FAE5",
    },
    {
      label: "Baru Bulan Ini",
      value: data?.newMembersThisMonth || 0,
      icon: "🆕",
      color: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      label: "Pelayan Gereja",
      value: data?.totalServants || 0,
      icon: "🙏",
      color: "#7C3AED",
      bg: "#EDE9FE",
    },
    {
      label: "Lagu Tersimpan",
      value: data?.totalSongs || 0,
      icon: "🎵",
      color: "#DC2626",
      bg: "#FEE2E2",
    },
    {
      label: "Persembahan Bulan Ini",
      value: fmt(data?.donationsThisMonth || 0),
      icon: "💰",
      color: "#D97706",
      bg: "#FEF3C7",
    },
  ];

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#1E293B" }}>
          Selamat datang, {user?.fullName?.split(" ")[0]} 👋
        </h1>
        <p
          style={{
            color: "#64748B",
            marginTop: "0.25rem",
            fontSize: "0.875rem",
          }}>
          {new Date().toLocaleDateString("id-ID", { dateStyle: "full" })}
        </p>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1rem",
          marginBottom: "1.5rem",
        }}>
        {statCards.map((card) => (
          <div key={card.label} className="stat-card">
            <div
              className="stat-icon"
              style={{ background: card.bg, fontSize: "1.5rem" }}>
              {card.icon}
            </div>
            <div>
              <div
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "700",
                  color: card.color,
                }}>
                {card.value}
              </div>
              <div style={{ fontSize: "0.8125rem", color: "#64748B" }}>
                {card.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "1rem",
        }}>
        {/* Jadwal Ibadah */}
        <div className="card">
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: "1rem",
            }}>
            📅 Jadwal Ibadah Aktif
          </h2>
          {data?.upcomingServices?.length === 0 ? (
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              Belum ada jadwal.{" "}
              <a href="/dashboard/services" style={{ color: "#4F46E5" }}>
                Buat sekarang →
              </a>
            </p>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}>
              {data?.upcomingServices?.map((s: any) => (
                <div
                  key={s.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.625rem 0.875rem",
                    background: "#F8FAFC",
                    borderRadius: "8px",
                    borderLeft: "3px solid #4F46E5",
                  }}>
                  <div>
                    <div
                      style={{
                        fontWeight: "600",
                        fontSize: "0.875rem",
                        color: "#1E293B",
                      }}>
                      {s.name}
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "#64748B" }}>
                      {s.location || "Gedung Utama"}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontSize: "0.8125rem",
                        fontWeight: "600",
                        color: "#4F46E5",
                      }}>
                      {DAYS[s.dayOfWeek]}
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "#64748B" }}>
                      {s.startTime} - {s.endTime}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pengumuman */}
        <div className="card">
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: "600",
              color: "#1E293B",
              marginBottom: "1rem",
            }}>
            📢 Pengumuman Terbaru
          </h2>
          {data?.recentAnnouncements?.length === 0 ? (
            <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
              Belum ada pengumuman.{" "}
              <a href="/dashboard/announcements" style={{ color: "#4F46E5" }}>
                Buat sekarang →
              </a>
            </p>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}>
              {data?.recentAnnouncements?.map((a: any) => (
                <div
                  key={a.id}
                  style={{
                    padding: "0.625rem 0.875rem",
                    background: "#F8FAFC",
                    borderRadius: "8px",
                    borderLeft: `3px solid ${a.type === "URGENT" ? "#DC2626" : a.type === "WARNING" ? "#D97706" : "#4F46E5"}`,
                  }}>
                  <div
                    style={{
                      fontWeight: "600",
                      fontSize: "0.875rem",
                      color: "#1E293B",
                    }}>
                    {a.title}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#64748B",
                      marginTop: "0.25rem",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}>
                    {a.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Persembahan terbaru */}
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}>
          <h2 style={{ fontSize: "1rem", fontWeight: "600", color: "#1E293B" }}>
            💰 Persembahan Terbaru
          </h2>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.75rem", color: "#64748B" }}>
              Total Keseluruhan
            </div>
            <div style={{ fontWeight: "700", color: "#059669" }}>
              {fmt(data?.totalDonations || 0)}
            </div>
          </div>
        </div>
        {data?.recentDonations?.length === 0 ? (
          <p style={{ color: "#94A3B8", fontSize: "0.875rem" }}>
            Belum ada data.{" "}
            <a href="/dashboard/donations" style={{ color: "#4F46E5" }}>
              Input sekarang →
            </a>
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Jemaat</th>
                  <th>Jumlah</th>
                  <th>Tipe</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentDonations?.map((d: any) => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: "500" }}>{d.member?.fullName}</td>
                    <td style={{ fontWeight: "700", color: "#059669" }}>
                      {fmt(d.amount)}
                    </td>
                    <td>
                      <span className="badge badge-blue">{d.type}</span>
                    </td>
                    <td style={{ color: "#64748B" }}>
                      {new Date(d.transactionDate).toLocaleDateString("id-ID", {
                        dateStyle: "medium",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
