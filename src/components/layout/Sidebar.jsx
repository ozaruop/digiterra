import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import {
  Home, Plus, ArrowLeftRight, List,
  Clock, BarChart2, Shield, LogOut, User, Users
} from "lucide-react";

const ADMIN_NAV = [
  { path: "/admin",                   icon: Home,           label: "Dashboard"          },
  { path: "/admin/add",               icon: Plus,           label: "Add Property"       },
  { path: "/admin/properties",        icon: List,           label: "All Properties"     },
  { path: "/admin/transfer-requests", icon: ArrowLeftRight, label: "Transfer Requests"  },
  { path: "/admin/history",           icon: Clock,          label: "Audit History"      },
  { path: "/admin/report",            icon: BarChart2,      label: "Area Report"        },
  { path: "/admin/verify",            icon: Shield,         label: "Verify Integrity"   },
  { path: "/admin/users",             icon: Users,          label: "Manage Users"       },
];

const CLIENT_NAV = [
  { path: "/client",                  icon: Home,           label: "Dashboard"          },
  { path: "/client/my-properties",    icon: List,           label: "My Properties"      },
  { path: "/client/transfer-request", icon: ArrowLeftRight, label: "Request Transfer"   },
  { path: "/client/account",          icon: User,           label: "My Account"         },
];

export default function Sidebar() {
  const { user, logout, isAdmin } = useAuth();
  const { stats } = useData();
  const navigate  = useNavigate();
  const location  = useLocation();
  const nav       = isAdmin ? ADMIN_NAV : CLIENT_NAV;

  return (
    <div style={{
      width: 232,
      background: "#080512",
      borderRight: "1px solid #1A1230",
      display: "flex", flexDirection: "column",
      height: "100vh", overflowY: "auto", flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid #1A1230" }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 20, fontWeight: 700, color: "#EDE9FA", lineHeight: 1,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#A78BFA", boxShadow: "0 0 8px #A78BFA" }} />
          DigiTerra
        </div>
        <div style={{ fontSize: 9, color: "#2A2048", letterSpacing: 2.5, textTransform: "uppercase", marginTop: 4 }}>
          Land Registry
        </div>
      </div>

      {/* User pill */}
      <div style={{ padding: "10px 18px", borderBottom: "1px solid #1A1230", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          background: "rgba(109,40,217,0.2)", border: "1px solid rgba(109,40,217,0.4)",
          borderRadius: "50%", width: 30, height: 30,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          fontSize: 12, fontWeight: 700, color: "#A78BFA",
        }}>
          {user?.name?.[0]}
        </div>
        <div style={{ overflow: "hidden" }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "#EDE9FA", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {user?.name}
          </div>
          <div style={{ fontSize: 9.5, color: "#3D2875", textTransform: "uppercase", letterSpacing: 1 }}>
            {user?.role}
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "6px 8px" }}>
        {nav.map(({ path, icon: Icon, label }) => {
          const active        = location.pathname === path;
          const pendingBadge  = label === "Transfer Requests" && stats.pending > 0;
          return (
            <div key={path} onClick={() => navigate(path)} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "8px 12px", cursor: "pointer", borderRadius: 7, marginBottom: 1,
              background: active ? "rgba(109,40,217,0.18)" : "transparent",
              color: active ? "#A78BFA" : "#4A4060",
              fontWeight: active ? 600 : 400, fontSize: 13,
              transition: "all 0.15s",
              border: active ? "1px solid rgba(109,40,217,0.25)" : "1px solid transparent",
            }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(109,40,217,0.08)"; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <Icon size={14} />
                {label}
              </div>
              {pendingBadge && (
                <span style={{ background: "#6D28D9", color: "#EDE9FA", borderRadius: 10, fontSize: 10, fontWeight: 700, padding: "1px 6px" }}>
                  {stats.pending}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Stats */}
      <div style={{ padding: "12px 18px", borderTop: "1px solid #1A1230" }}>
        <div style={{ fontSize: 9, color: "#1A1230", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
          Live Stats
        </div>
        {[["Properties", stats.total], ["Transfers", stats.transfers], ["Pending", stats.pending]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#3D2875", marginBottom: 4 }}>
            <span>{k}</span>
            <span style={{ color: "#7C3AED", fontWeight: 600 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Logout */}
      <div onClick={() => { logout(); navigate("/login"); }} style={{
        padding: "12px 18px", borderTop: "1px solid #1A1230",
        display: "flex", alignItems: "center", gap: 9,
        cursor: "pointer", color: "#3D2875", fontSize: 13,
        transition: "color 0.2s",
      }}
        onMouseEnter={e => e.currentTarget.style.color = "#A78BFA"}
        onMouseLeave={e => e.currentTarget.style.color = "#3D2875"}
      >
        <LogOut size={13} /> Sign Out
      </div>
    </div>
  );
}