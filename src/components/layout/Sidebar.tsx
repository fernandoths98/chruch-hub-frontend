"use client";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";

const menuItems = [
  { icon: "🏠", label: "Dashboard", href: "/dashboard" },
  { icon: "👥", label: "Jemaat", href: "/dashboard/members" },
  { icon: "🙏", label: "Pelayan", href: "/dashboard/servants" },
  { icon: "📅", label: "Jadwal Ibadah", href: "/dashboard/services" },
  { icon: "🎵", label: "Music Box", href: "/dashboard/music" },
  { icon: "📋", label: "Liturgi", href: "/dashboard/liturgy" },
  { icon: "📢", label: "Pengumuman", href: "/dashboard/announcements" },
  { icon: "🖼️", label: "Galeri", href: "/dashboard/gallery" },
  { icon: "💰", label: "Persembahan", href: "/dashboard/donations" },
  { icon: "⚙️", label: "Pengaturan", href: "/dashboard/settings" },
];

export default function Sidebar({
  open,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  return (
    <aside
      style={{
        width: "260px",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        background: "#1E293B",
        color: "white",
        overflowY: "auto",
        zIndex: 50,
        transition: "transform 0.3s ease",
        transform: open ? "translateX(0)" : undefined,
        display: "flex",
        flexDirection: "column",
      }}
      className={open ? "sidebar open" : "sidebar"}>
      {/* Logo */}
      <div
        style={{
          padding: "1.25rem 1rem",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          flexShrink: 0,
        }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.25rem",
            }}>
            ⛪
          </div>
          <div>
            <div
              style={{
                fontWeight: "700",
                fontSize: "0.9375rem",
                color: "white",
              }}>
              {(user as any)?.church?.name || "Church Manager"}
            </div>
            <div style={{ fontSize: "0.75rem", color: "#94A3B8" }}>
              Management System
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav style={{ padding: "0.75rem", flex: 1 }}>
        {menuItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <button
              key={item.href}
              onClick={() => {
                router.push(item.href);
                onClose?.();
              }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.625rem 0.875rem",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                marginBottom: "2px",
                background: isActive ? "rgba(99,102,241,0.3)" : "transparent",
                color: isActive ? "#A5B4FC" : "#94A3B8",
                fontWeight: isActive ? "600" : "400",
                fontSize: "0.875rem",
                textAlign: "left",
                transition: "all 0.2s",
                borderLeft: isActive
                  ? "3px solid #818CF8"
                  : "3px solid transparent",
              }}>
              <span
                style={{
                  fontSize: "1rem",
                  width: "20px",
                  textAlign: "center",
                }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User profile */}
      <div
        style={{
          padding: "1rem",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          flexShrink: 0,
        }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "0.75rem",
          }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "600",
              fontSize: "0.875rem",
              flexShrink: 0,
            }}>
            {user?.fullName?.[0] || "U"}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                color: "white",
                fontSize: "0.875rem",
                fontWeight: "500",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}>
              {user?.fullName || "User"}
            </div>
            <div style={{ color: "#94A3B8", fontSize: "0.75rem" }}>
              {user?.role?.replace("_", " ") || "Member"}
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "0.5rem",
            background: "rgba(239,68,68,0.15)",
            color: "#FCA5A5",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "0.8125rem",
            fontWeight: "500",
          }}>
          🚪 Keluar
        </button>
      </div>
    </aside>
  );
}
