import { Link } from "react-router-dom";
import logo from "../assets/hsl-logo.png";

function Navbar() {

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const currentDate =
    new Date().toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );

  return (
    <nav
      style={{
        background: "#002B5B",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 30px",
        boxShadow:
          "0 3px 12px rgba(0,0,0,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 999
      }}
    >

      {/* LEFT */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px"
        }}
      >
        <img
          src={logo}
          alt="HSL Logo"
          style={{
            width: "65px",
            height: "65px",
            objectFit: "contain"
          }}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: "30px"
            }}
          >
            Hindustan Shipyard Limited
          </h2>

          <div
            style={{
              color: "#FFD700",
              fontSize: "14px"
            }}
          >
            Document Workflow Management System
          </div>
        </div>
      </div>

      {/* CENTER */}

      <div
        style={{
          display: "flex",
          gap: "30px"
        }}
      >
        <Link style={menuStyle} to="/dashboard">
          Dashboard
        </Link>

        <Link style={menuStyle} to="/projects">
          Projects
        </Link>

        <Link style={menuStyle} to="/project-team">
          Project Team
        </Link>

        <Link style={menuStyle} to="/documents">
          Documents
        </Link>

        <Link style={menuStyle} to="/upload">
          Upload
        </Link>

        <Link style={menuStyle} to="/rfpqueries">
          Queries
        </Link>

        <Link style={menuStyle} to="/notifications">
          🔔
        </Link>
      </div>

      {/* RIGHT */}

      <div
        style={{
          textAlign: "right"
        }}
      >
        <div
          style={{
            fontWeight: "bold",
            fontSize: "18px"
          }}
        >
          System Super Admin
        </div>

        <div
          style={{
            fontSize: "12px",
            opacity: 0.8,
            marginBottom: "6px"
          }}
        >
          {currentDate}
        </div>

        <button
          onClick={logout}
          style={{
            background: "#FFD700",
            color: "#002B5B",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Logout
        </button>
      </div>

    </nav>
  );
}

const menuStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "16px"
};

export default Navbar;