import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import logo from "../assets/hsl-logo.png";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalDocuments: 0,
    totalQueries: 0,
    totalSubmissions: 0,
    approved: 0,
    rejected: 0,
    pending: 0
  });

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [teamData, setTeamData] = useState(null);

  useEffect(() => {
    loadDashboard();
    loadProjects();
  }, []);

  const loadDashboard = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setStats(res.data.dashboard);
    } catch (error) {
      console.error(error);
    }
  };

  const loadProjects = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/projects",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setProjects(res.data.projects);
    } catch (error) {
      console.error(error);
    }
  };

  const loadProjectTeam = async (projectId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:5000/api/projects/${projectId}/team`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setTeamData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
          background: "#F4F6F9",
          minHeight: "100vh"
        }}
      >
        {/* HERO SECTION */}
        <div
          style={{
            background: "linear-gradient(135deg,#002B5B,#004A99)",
            color: "white",
            borderRadius: "20px",
            padding: "35px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "38px"
              }}
            >
              Hindustan Shipyard Limited
            </h1>
            <h3
              style={{
                marginTop: "10px",
                color: "#FFD700"
              }}
            >
              Document Workflow Management System
            </h3>
            <p
              style={{
                marginTop: "15px",
                opacity: 0.9
              }}
            >
              Centralized portal for projects, document management, workflow approvals, audit tracking and notifications.
            </p>
          </div>
          <img
            src={logo}
            alt="HSL"
            style={{
              width: "120px"
            }}
          />
        </div>

        {/* SECTION TITLE */}
        <h2
          style={{
            marginTop: "35px",
            color: "#002B5B"
          }}
        >
          Dashboard Overview
        </h2>

        {/* CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          <Card
            title="Projects"
            value={stats.totalProjects}
            icon="🚢"
            color="#1976D2"
          />
          <Card
            title="Queries"
            value={stats.totalQueries}
            icon="❓"
            color="#8E24AA"
          />
          <Card
            title="Submissions"
            value={stats.totalSubmissions}
            icon="📨"
            color="#FB8C00"
          />
          <Card
            title="Accepted"
            value={stats.approved}
            icon="✅"
            color="#43A047"
          />
          <Card
            title="Deleted"
            value={stats.rejected}
            icon="🗑️"
            color="#D32F2F"
          />
        </div>

        {/* PROJECT TEAM STRUCTURE */}
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            marginTop: "30px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >
          <h2
            style={{
              color: "#002B5B"
            }}
          >
            Project Team Structure
          </h2>

          <select
            value={selectedProject}
            onChange={(e) => {
              setSelectedProject(e.target.value);
              if (e.target.value) {
                loadProjectTeam(e.target.value);
              } else {
                setTeamData(null);
              }
            }}
            style={{
              padding: "10px",
              width: "350px",
              marginBottom: "20px"
            }}
          >
            <option value="">Select Project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.project_name}
              </option>
            ))}
          </select>

          {teamData && (
            <div>
              <h2
                style={{
                  color: "#002B5B",
                  marginBottom: "20px"
                }}
              >
                {teamData.project?.project_name}
              </h2>

              <div
                style={{
                  background: "#E3F2FD",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  textAlign: "center"
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    color: "#0D47A1"
                  }}
                >
                  👨‍💼 Project Manager
                </h3>

                {teamData.members
                  ?.filter((m) => m.assignment_role === "project_manager")
                  .map((m) => (
                    <div
                      key={m.id}
                      style={{
                        marginTop: "10px",
                        fontSize: "18px",
                        fontWeight: "bold"
                      }}
                    >
                      {m.name} (ID: {m.id})
                    </div>
                  ))}
              </div>

              {[
                ...new Set(
                  teamData.members?.map((m) => m.department_name).filter(Boolean)
                )
              ].map((dep) => {
                const admin = teamData.members.find(
                  (m) =>
                    m.department_name === dep &&
                    m.assignment_role === "department_admin"
                );

                const users = teamData.members.filter(
                  (m) =>
                    m.department_name === dep &&
                    m.assignment_role === "user"
                );

                return (
                  <div
                    key={dep}
                    style={{
                      background: "#FFFFFF",
                      borderRadius: "12px",
                      padding: "20px",
                      marginBottom: "20px",
                      borderLeft: "6px solid #1976D2",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                    }}
                  >
                    <h3
                      style={{
                        color: "#1976D2",
                        marginTop: 0
                      }}
                    >
                      🏢 {dep} Department
                    </h3>

                    {admin && (
                      <div
                        style={{
                          background: "#FFF3CD",
                          padding: "10px",
                          borderRadius: "8px",
                          marginBottom: "15px"
                        }}
                      >
                        <strong>Department Admin:</strong> {admin.name} (ID: {admin.id})
                      </div>
                    )}

                    <div>
                      <strong>Team Members</strong>
                    </div>

                    {users.map((user) => (
                      <div
                        key={user.id}
                        style={{
                          padding: "8px 15px",
                          marginTop: "8px",
                          background: "#F5F5F5",
                          borderRadius: "6px"
                        }}
                      >
                        👤 {user.name} (ID: {user.id})
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SECOND ROW */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
            marginTop: "30px"
          }}
        >
          {/* RECENT ACTIVITY */}
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
            }}
          >
            <h2
              style={{
                color: "#002B5B"
              }}
            >
              Recent Activity
            </h2>
            <table width="100%" cellPadding="15">
              <tbody>
                <tr>
                  <td>🚢 New Project Created</td>
                  <td>Completed</td>
                </tr>
                <tr>
                  <td>📁 Document Uploaded</td>
                  <td>Completed</td>
                </tr>
                <tr>
                  <td>🔄 Workflow Approval</td>
                  <td>Running</td>
                </tr>
                <tr>
                  <td>❓ Query Review</td>
                  <td>Active</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* STATUS */}
          <div
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
            }}
          >
            <h2
              style={{
                color: "#002B5B"
              }}
            >
              System Status
            </h2>
            <p>🟢 Backend Server Online</p>
            <p>🟢 MySQL Connected</p>
            <p>🟢 Authentication Active</p>
            <p>🟢 Workflow Running</p>
            <p>🟢 Notifications Enabled</p>
            <hr />
            <p>
              <strong>Current Date</strong>
            </p>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function Card({ title, value, icon, color }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        borderTop: `5px solid ${color}`,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}
    >
      <div
        style={{
          fontSize: "28px"
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          color: "#555"
        }}
      >
        {title}
      </h3>
      <h1
        style={{
          color: color,
          margin: 0,
          fontSize: "42px"
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default Dashboard;