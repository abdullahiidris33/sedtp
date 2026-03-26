import { NavLink } from "react-router-dom";
import { getRoleName } from "../utils/roleUtils";

function Sidebar() {
  const role = getRoleName();

  const menus = {
    governor: [
      { name: "Overview", path: "/dashboard", icon: "📊" },
      { name: "Schools", path: "/schools", icon: "🏫" },
      { name: "Teachers", path: "/teachers", icon: "👨‍🏫" },
      { name: "Attendance", path: "/attendance", icon: "📝" },
      { name: "Infrastructure", path: "/infrastructure", icon: "🏗️" },
      { name: "Reports", path: "/reports", icon: "📑" },
    ],
    chairman: [
      { name: "Overview", path: "/dashboard", icon: "📊" },
      { name: "Schools", path: "/schools", icon: "🏫" },
      { name: "Attendance", path: "/attendance", icon: "📝" },
      { name: "Reports", path: "/reports", icon: "📑" },
    ],
    secretary: [
      { name: "Overview", path: "/dashboard", icon: "📊" },
      { name: "Attendance", path: "/attendance", icon: "📝" },
      { name: "Reports", path: "/reports", icon: "📑" },
    ],
    sso: [
      { name: "Overview", path: "/dashboard", icon: "📊" },
      { name: "My Schools", path: "/schools", icon: "🏫" },
      { name: "Attendance", path: "/attendance", icon: "📝" },
    ],
    principal: [
      { name: "Overview", path: "/dashboard", icon: "📊" },
      { name: "Teachers", path: "/teachers", icon: "👨‍🏫" },
      { name: "Attendance", path: "/attendance", icon: "📝" },
    ],
    teacher: [
      { name: "Overview", path: "/dashboard", icon: "📊" },
      { name: "My Attendance", path: "/attendance", icon: "📝" },
      { name: "Profile", path: "/profile", icon: "👤" },
    ],
  };

  const links = menus[role] || [];

  return (
    <aside
      style={{
        width: "260px",
        minHeight: "calc(100vh - 73px)",
        background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        color: "#fff",
        padding: "24px 16px",
        position: "sticky",
        top: "73px",
      }}
    >
      <div className="mb-4">
        <h5 className="fw-bold mb-1 text-white">Dashboard</h5>
        <small style={{ color: "#cbd5e1", textTransform: "capitalize" }}>
          {role || "User"}
        </small>
      </div>

      <div className="d-flex flex-column gap-2">
        {links.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            end={link.path === "/dashboard"}
            className="text-decoration-none"
            style={({ isActive }) => ({
              color: "#fff",
              background: isActive ? "rgba(255,255,255,0.12)" : "transparent",
              padding: "12px 14px",
              borderRadius: "12px",
              fontWeight: isActive ? "700" : "500",
              display: "flex",
              alignItems: "center",
              border: isActive
                ? "1px solid rgba(255,255,255,0.18)"
                : "1px solid transparent",
              transition: "0.3s ease",
            })}
          >
            <span style={{ marginRight: "10px", fontSize: "18px" }}>
              {link.icon}
            </span>
            {link.name}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;