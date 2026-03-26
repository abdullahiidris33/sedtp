import { useNavigate } from "react-router-dom";
import { getStoredUser, getRoleName } from "../utils/roleUtils";

function Navbar() {
  const navigate = useNavigate();
  const user = getStoredUser();
  const roleName = getRoleName();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-3 shadow-sm"
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div>
        <h4 className="mb-0 fw-bold" style={{ color: "#0f172a" }}>
          SEDTP Portal
        </h4>
        <small className="text-muted">
          School Education Development Tracking Platform
        </small>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold" style={{ color: "#0f172a" }}>
            {user?.username || "User"}
          </div>
          <small
            style={{
              background: "#eef2ff",
              color: "#4338ca",
              padding: "4px 10px",
              borderRadius: "20px",
              fontSize: "12px",
              textTransform: "capitalize",
            }}
          >
            {roleName || "No role"}
          </small>
        </div>

        <button
          onClick={handleLogout}
          className="btn btn-danger btn-sm"
          style={{
            borderRadius: "10px",
            padding: "8px 14px",
            fontWeight: "600",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;