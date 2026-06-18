import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const role = user.role_name || user.role || "User";

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const superAdminMenus = [
    {
      path: "/dashboard",
      icon: "📊",
      name: "Dashboard"
    },
    {
      path: "/projects",
      icon: "🚢",
      name: "Projects"
    },
    {
      path: "/project-team",
      icon: "👨‍👩‍👧‍👦",
      name: "Project Team"
    },
    {
      path: "/documents",
      icon: "📁",
      name: "Documents"
    },
    {
      path: "/upload",
      icon: "⬆️",
      name: "Upload"
    },
    {
      path: "/rfpqueries",
      icon: "❓",
      name: "RFP Queries"
    },
    {
      path: "/workflow",
      icon: "🔄",
      name: "Workflow"
    },
    {
      path: "/notifications",
      icon: "🔔",
      name: "Notifications"
    },
    {
      path: "/users",
      icon: "👥",
      name: "Users"
    },
    {
      path: "/audit",
      icon: "📜",
      name: "Audit Logs"
    },
    {
      path: "/profile",
      icon: "👤",
      name: "Profile"
    },
    {
      path: "/settings",
      icon: "⚙️",
      name: "Settings"
    }
  ];

  const projectAdminMenus = [
    {
      path: "/dashboard",
      icon: "📊",
      name: "Dashboard"
    },
    {
      path: "/projects",
      icon: "🚢",
      name: "Projects"
    },
    {
      path: "/project-team",
      icon: "👨‍👩‍👧‍👦",
      name: "Project Team"
    },
    {
      path: "/documents",
      icon: "📁",
      name: "Documents"
    },
    {
      path: "/rfpqueries",
      icon: "❓",
      name: "RFP Queries"
    },
    {
      path: "/workflow",
      icon: "🔄",
      name: "Workflow"
    },
    {
      path: "/notifications",
      icon: "🔔",
      name: "Notifications"
    },
    {
      path: "/profile",
      icon: "👤",
      name: "Profile"
    }
  ];

  const departmentMenus = [
    {
      path: "/dashboard",
      icon: "📊",
      name: "Dashboard"
    },
    {
      path: "/documents",
      icon: "📁",
      name: "Documents"
    },
    {
      path: "/rfpqueries",
      icon: "❓",
      name: "RFP Queries"
    },
    {
      path: "/workflow",
      icon: "🔄",
      name: "Workflow"
    },
    {
      path: "/notifications",
      icon: "🔔",
      name: "Notifications"
    },
    {
      path: "/profile",
      icon: "👤",
      name: "Profile"
    }
  ];

  const roleName = String(role).toLowerCase();

  let menuItems = departmentMenus;

  if (roleName.includes("super")) {
    menuItems = superAdminMenus;
  } else if (roleName.includes("project")) {
    menuItems = projectAdminMenus;
  }

  return (
    <div
      style={{
        width: "270px",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        background: "linear-gradient(180deg,#002B5B,#003D82,#0057B8)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 0 15px rgba(0,0,0,0.25)",
        zIndex: 1000
      }}
    >
      {/* Logo */}

      <div
        style={{
          padding: "25px",
          textAlign: "center",
          borderBottom: "1px solid rgba(255,255,255,0.15)"
        }}
      >
        <h1
          style={{
            color: "#FFD700",
            margin: 0,
            fontSize: "34px"
          }}
        >
          HSL
        </h1>

        <p
          style={{
            marginTop: "8px",
            fontSize: "12px",
            opacity: 0.85
          }}
        >
          RFP Queries Portal
        </p>
      </div>

      {/* User Card */}

      <div
        style={{
          padding: "15px",
          textAlign: "center",
          borderBottom: "1px solid rgba(255,255,255,0.1)"
        }}
      >
        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "#FFD700",
            color: "#002B5B",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            fontWeight: "bold"
          }}
        >
          {user.name ? user.name.charAt(0) : "A"}
        </div>

        <div
          style={{
            marginTop: "10px",
            fontWeight: "bold"
          }}
        >
          {user.name || "Administrator"}
        </div>

        <div
          style={{
            fontSize: "12px",
            opacity: 0.8
          }}
        >
          {role}
        </div>
      </div>

      {/* Menu */}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "15px"
        }}
      >
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: "block",
              textDecoration: "none",
              marginBottom: "10px",
              padding: "14px",
              borderRadius: "10px",

              background:
                location.pathname === item.path
                  ? "#FFD700"
                  : "rgba(255,255,255,0.08)",

              color: location.pathname === item.path ? "#002B5B" : "white",

              fontWeight: "600",

              transition: "0.3s"
            }}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </div>

      {/* Footer */}

      <div
        style={{
          padding: "20px",
          borderTop: "1px solid rgba(255,255,255,0.15)"
        }}
      >
        <button
          onClick={logout}
          style={{
            width: "100%",
            background: "#FFD700",
            color: "#002B5B",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;