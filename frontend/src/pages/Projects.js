import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Projects() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [projects, setProjects]   = useState([]);
  const [search, setSearch]       = useState("");
  const [showForm, setShowForm]   = useState(false);
  const [newProject, setNewProject] = useState({
    project_name: "",
    project_code: "",
    description:  "",
    start_date:   "",
    end_date:     ""
  });

  useEffect(() => {
    loadProjects();
  }, []);

  /* ─── loaders ─── */

  const loadProjects = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/projects",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProjects(res.data.projects || []);
    } catch (error) {
      console.error(error);
    }
  };

  /* ─── CRUD ─── */

  const createProject = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/projects",
        newProject,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Project Created Successfully");
      setShowForm(false);
      setNewProject({
        project_name: "",
        project_code: "",
        description:  "",
        start_date:   "",
        end_date:     ""
      });
      loadProjects();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to create project"
      );
    }
  };

  const completeProject = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/projects/${id}/complete`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Project Completed");
      loadProjects();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed"
      );
    }
  };

  /* ─── helpers ─── */

  const filteredProjects = projects.filter((project) =>
    JSON.stringify(project)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const statusStyle = (status) => {
    if (status === "completed") return { bg: "#E3F2FD", color: "#1565C0" };
    if (status === "closed")    return { bg: "#FDECEC", color: "#D32F2F" };
    return                             { bg: "#E8F5E9", color: "#2E7D32" };
  };

  const statusEmoji = (status) => {
    if (status === "completed") return "🔵";
    if (status === "closed")    return "🔴";
    return                             "🟢";
  };

  /* ─── shared input style ─── */

  const fieldStyle = {
    width:        "100%",
    padding:      "10px",
    marginBottom: "10px",
    border:       "1px solid #ddd",
    borderRadius: "6px",
    boxSizing:    "border-box"
  };

  /* ════════════════════════════════════ */

  return (
    <>
      <Navbar />

      <div
        style={{
          padding:    "30px",
          background: "#F4F6F9",
          minHeight:  "100vh"
        }}
      >

        {/* ── Header ── */}
        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "center",
            marginBottom:   "25px"
          }}
        >
          <div>
            <h1 style={{ color: "#002B5B", margin: 0 }}>
              Projects Management
            </h1>
            <p style={{ color: "#666", marginTop: "5px" }}>
              Hindustan Shipyard Project Repository
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            style={{
              background:   "#002B5B",
              color:        "white",
              border:       "none",
              padding:      "12px 20px",
              borderRadius: "8px",
              cursor:       "pointer",
              fontWeight:   "bold"
            }}
          >
            + New Project
          </button>
        </div>

        {/* ── Create Project Form ── */}
        {showForm && (
          <div
            style={{
              background:    "white",
              padding:       "20px",
              borderRadius:  "12px",
              marginBottom:  "20px",
              boxShadow:     "0 5px 15px rgba(0,0,0,0.08)"
            }}
          >
            <h3 style={{ color: "#002B5B", marginTop: 0 }}>
              Create New Project
            </h3>

            <input
              type="text"
              placeholder="Project Name"
              value={newProject.project_name}
              onChange={(e) =>
                setNewProject({ ...newProject, project_name: e.target.value })
              }
              style={fieldStyle}
            />

            <input
              type="text"
              placeholder="Project Code"
              value={newProject.project_code}
              onChange={(e) =>
                setNewProject({ ...newProject, project_code: e.target.value })
              }
              style={fieldStyle}
            />

            <textarea
              placeholder="Description"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
              rows={3}
              style={{ ...fieldStyle, resize: "vertical" }}
            />

            <div
              style={{ display: "flex", gap: "10px", marginBottom: "10px" }}
            >
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: "13px", color: "#555" }}>
                  Start Date
                </label>
                <input
                  type="date"
                  value={newProject.start_date}
                  onChange={(e) =>
                    setNewProject({ ...newProject, start_date: e.target.value })
                  }
                  style={{ ...fieldStyle, marginTop: "4px", marginBottom: 0 }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: "13px", color: "#555" }}>
                  End Date
                </label>
                <input
                  type="date"
                  value={newProject.end_date}
                  onChange={(e) =>
                    setNewProject({ ...newProject, end_date: e.target.value })
                  }
                  style={{ ...fieldStyle, marginTop: "4px", marginBottom: 0 }}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button
                onClick={createProject}
                style={{
                  background:   "#2E7D32",
                  color:        "white",
                  border:       "none",
                  padding:      "10px 24px",
                  borderRadius: "8px",
                  cursor:       "pointer",
                  fontWeight:   "bold"
                }}
              >
                Save Project
              </button>

              <button
                onClick={() => setShowForm(false)}
                style={{
                  background:   "#D32F2F",
                  color:        "white",
                  border:       "none",
                  padding:      "10px 24px",
                  borderRadius: "8px",
                  cursor:       "pointer",
                  fontWeight:   "bold"
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ── Stat Cards ── */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap:                 "20px",
            marginBottom:        "25px"
          }}
        >
          <StatCard
            title="Total Projects"
            value={projects.length}
            color="#002B5B"
          />
          <StatCard
            title="🟢 Active"
            value={projects.filter((p) => p.status === "active" || !p.status).length}
            color="#2E7D32"
          />
          <StatCard
            title="🔵 Completed"
            value={projects.filter((p) => p.status === "completed").length}
            color="#1565C0"
          />
          <StatCard
            title="🔴 Closed"
            value={projects.filter((p) => p.status === "closed").length}
            color="#D32F2F"
          />
        </div>

        {/* ── Projects Table ── */}
        <div
          style={{
            background:    "white",
            padding:       "25px",
            borderRadius:  "15px",
            boxShadow:     "0 5px 15px rgba(0,0,0,0.08)"
          }}
        >
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width:        "100%",
              padding:      "12px",
              border:       "1px solid #ddd",
              borderRadius: "8px",
              marginBottom: "20px",
              boxSizing:    "border-box"
            }}
          />

          <table
            width="100%"
            cellPadding="12"
            style={{ borderCollapse: "collapse" }}
          >
            <thead>
              <tr style={{ background: "#002B5B", color: "white" }}>
                <th>ID</th>
                <th>Project Code</th>
                <th>Project Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Created By</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    align="center"
                    style={{ padding: "30px", color: "#999" }}
                  >
                    No Projects Found
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => {
                  const { bg, color } = statusStyle(project.status);
                  return (
                    <tr
                      key={project.id}
                      style={{ borderBottom: "1px solid #eee" }}
                    >
                      <td>{project.id}</td>
                      <td>{project.project_code}</td>
                      <td>{project.project_name}</td>
                      <td>{project.description || "-"}</td>

                      {/* Status badge */}
                      <td>
                        <span
                          style={{
                            padding:      "5px 12px",
                            borderRadius: "20px",
                            background:   bg,
                            color:        color,
                            fontSize:     "13px",
                            fontWeight:   "bold",
                            whiteSpace:   "nowrap"
                          }}
                        >
                          {statusEmoji(project.status)}{" "}
                          {project.status || "active"}
                        </span>
                      </td>

                      <td>{project.created_by_name || "-"}</td>

                      {/* Action column */}
                      <td>
                        {user.role_id === 1 && (project.status === "active" || !project.status) && (
                          <button
                            onClick={() => completeProject(project.id)}
                            style={{
                              background: "#1565C0",
                              color: "white",
                              border: "none",
                              padding: "6px 14px",
                              borderRadius: "6px",
                              cursor: "pointer",
                              fontWeight: "bold",
                              fontSize: "13px"
                            }}
                          >
                            Complete
                          </button>
                        )}

                        {project.status === "completed" && (
                          <span
                            style={{
                              color: "#1565C0",
                              fontWeight: "bold"
                            }}
                          >
                            ✓ Completed
                          </span>
                        )}

                        {project.status === "closed" && (
                          <span
                            style={{
                              color: "#D32F2F",
                              fontWeight: "bold"
                            }}
                          >
                            ✗ Closed
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>
    </>
  );
}

function StatCard({ title, value, color = "#002B5B" }) {
  return (
    <div
      style={{
        background:    "white",
        padding:       "25px",
        borderRadius:  "15px",
        boxShadow:     "0 5px 15px rgba(0,0,0,0.08)"
      }}
    >
      <h3 style={{ color: "#555", marginBottom: "10px" }}>{title}</h3>
      <h1 style={{ color, margin: 0 }}>{value}</h1>
    </div>
  );
}

export default Projects;