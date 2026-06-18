
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function ProjectTeamManagement() {

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedProject, setSelectedProject] =
    useState("");

  const [selectedUser, setSelectedUser] =
    useState("");

  const [selectedRole, setSelectedRole] =
    useState("user");

  const [teamData, setTeamData] =
    useState(null);

  useEffect(() => {
    loadProjects();
    loadUsers();
  }, []);

  const token =
    localStorage.getItem("token");

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const loadProjects = async () => {
    try {

      const res =
        await axios.get(
          "http://localhost:5000/api/projects",
          authHeader
        );

      setProjects(res.data.projects || []);

    } catch (err) {
      console.error(err);
    }
  };

  const loadUsers = async () => {
    try {

      const res =
        await axios.get(
          "http://localhost:5000/api/users",
          authHeader
        );

      setUsers(res.data.users || []);

    } catch (err) {
      console.error(err);
    }
  };

  const loadTeam = async (projectId) => {
    try {

      const res =
        await axios.get(
          `http://localhost:5000/api/projects/${projectId}/team`,
          authHeader
        );

      setTeamData(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  const assignUser = async () => {

    if (
      !selectedProject ||
      !selectedUser
    ) {
      alert(
        "Select project and user"
      );
      return;
    }

    try {

      await axios.post(
        `http://localhost:5000/api/projects/${selectedProject}/assign-user`,
        {
          user_id: selectedUser,
          assignment_role:
            selectedRole
        },
        authHeader
      );

      alert(
        "Assigned Successfully"
      );

      loadTeam(selectedProject);

    } catch (err) {

      console.error(err);

      alert(
        "Assignment Failed"
      );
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

        <h2
          style={{
            color: "#002B5B"
          }}
        >
          Project Team Management
        </h2>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            marginTop: "20px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >

          <h3>
            Assign Team Member
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr 1fr auto",
              gap: "15px",
              marginTop: "15px"
            }}
          >

            <select
              value={selectedProject}
              onChange={(e) => {
                setSelectedProject(
                  e.target.value
                );

                if (
                  e.target.value
                ) {
                  loadTeam(
                    e.target.value
                  );
                }
              }}
            >
              <option value="">
                Select Project
              </option>

              {projects.map(
                (p) => (
                  <option
                    key={p.id}
                    value={p.id}
                  >
                    {p.project_name}
                  </option>
                )
              )}
            </select>

            <select
              value={selectedUser}
              onChange={(e) =>
                setSelectedUser(
                  e.target.value
                )
              }
            >
              <option value="">
                Select User
              </option>

              {users.map(
                (u) => (
                  <option
                    key={u.id}
                    value={u.id}
                  >
                    {u.name}
                  </option>
                )
              )}
            </select>

            <select
              value={selectedRole}
              onChange={(e) =>
                setSelectedRole(
                  e.target.value
                )
              }
            >
              <option value="project_manager">
                Project Manager
              </option>

              <option value="department_admin">
                Department Admin
              </option>

              <option value="user">
                User
              </option>
            </select>

            <button
              onClick={assignUser}
              style={{
                background:
                  "#002B5B",
                color: "white",
                border: "none",
                padding:
                  "10px 20px",
                borderRadius:
                  "8px",
                cursor:
                  "pointer"
              }}
            >
              Assign
            </button>

          </div>

        </div>

        {teamData && (

          <div
            style={{
              background:
                "white",
              marginTop:
                "25px",
              padding:
                "25px",
              borderRadius:
                "15px",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.08)"
            }}
          >

            <h3>
              {
                teamData.project
                  ?.project_name
              }
            </h3>

            <table
              width="100%"
              cellPadding="12"
            >

              <thead>

                <tr
                  style={{
                    background:
                      "#002B5B",
                    color:
                      "white"
                  }}
                >
                  <th>Name</th>
                  <th>Role</th>
                  <th>Department</th>
                </tr>

              </thead>

              <tbody>

                {teamData.members?.map(
                  (
                    member
                  ) => (
                    <tr
                      key={
                        member.id
                      }
                    >
                      <td>
                        {
                          member.name
                        }
                      </td>

                      <td>
                        {
                          member.assignment_role
                        }
                      </td>

                      <td>
                        {
                          member.department_name
                        }
                      </td>
                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>
    </>
  );
}

export default ProjectTeamManagement;

