import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function AuditLogs() {

  const [logs, setLogs] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs =
    async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res =
          await axios.get(
            "http://localhost:5000/api/audit",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setLogs(
          res.data.logs || []
        );

      } catch (error) {

        console.error(error);

      }
    };

  const filteredLogs =
    logs.filter((log) =>
      JSON.stringify(log)
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const totalLogs =
    logs.length;

  const userActivities =
    logs.filter(
      log =>
        log.action &&
        log.action
          .toLowerCase()
          .includes("user")
    ).length;

  const documentActivities =
    logs.filter(
      log =>
        log.action &&
        log.action
          .toLowerCase()
          .includes("document")
    ).length;

  const workflowActivities =
    logs.filter(
      log =>
        log.action &&
        log.action
          .toLowerCase()
          .includes("approve")
    ).length;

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

        <div
          style={{
            background:
              "linear-gradient(135deg,#002B5B,#004A99)",
            color: "white",
            padding: "25px",
            borderRadius: "15px",
            marginBottom: "25px"
          }}
        >
          <h1
            style={{
              margin: 0
            }}
          >
            Audit Logs
          </h1>

          <p>
            Complete system activity tracking
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "25px"
          }}
        >
          <StatCard
            title="Total Logs"
            value={totalLogs}
            color="#1565C0"
          />

          <StatCard
            title="User Activities"
            value={userActivities}
            color="#2E7D32"
          />

          <StatCard
            title="Document Activities"
            value={documentActivities}
            color="#FB8C00"
          />

          <StatCard
            title="Workflow Activities"
            value={workflowActivities}
            color="#8E24AA"
          />
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.08)"
          }}
        >

          <div
            style={{
              display: "flex",
              gap: "10px"
            }}
          >

            <input
              type="text"
              placeholder="Search Logs..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              style={{
                flex: 1,
                padding: "12px",
                border:
                  "1px solid #ddd",
                borderRadius: "8px"
              }}
            />

            <button
              onClick={loadLogs}
              style={{
                background:
                  "#002B5B",
                color: "white",
                border: "none",
                padding:
                  "12px 20px",
                borderRadius:
                  "8px",
                cursor:
                  "pointer"
              }}
            >
              Refresh
            </button>

          </div>

        </div>

        <div
          style={{
            background: "white",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >

          <table
            width="100%"
            cellPadding="12"
            style={{
              borderCollapse:
                "collapse"
            }}
          >

            <thead>
              <tr
                style={{
                  background:
                    "#002B5B",
                  color: "white"
                }}
              >
                <th>ID</th>
                <th>Employee ID</th>
                <th>User</th>
                <th>Module</th>
                <th>Action</th>
                <th>IP Address</th>
                <th>Date & Time</th>
              </tr>
            </thead>

            <tbody>

              {filteredLogs.length === 0 ? (

                <tr>
                  <td
                    colSpan="7"
                    align="center"
                    style={{
                      padding: "30px"
                    }}
                  >
                    No Audit Logs Found
                  </td>
                </tr>

              ) : (

                filteredLogs.map(
                  (log) => (

                    <tr
                      key={log.id}
                      style={{
                        borderBottom:
                          "1px solid #eee"
                      }}
                    >

                      <td>
                        {log.id}
                      </td>

                      <td>
                        {log.employee_id || "-"}
                      </td>

                      <td>
                        {log.name || "-"}
                      </td>

                      <td>
                        {log.module || "-"}
                      </td>

                      <td>

                        <span
                          style={{
                            padding:
                              "6px 12px",
                            borderRadius:
                              "20px",
                            fontSize:
                              "12px",
                            fontWeight:
                              "bold",
                            background:
                              "#E3F2FD",
                            color:
                              "#1565C0"
                          }}
                        >
                          {log.action}
                        </span>

                      </td>

                      <td>
                        {log.ip_address || "-"}
                      </td>

                      <td>
                        {log.created_at
                          ? new Date(
                              log.created_at
                            ).toLocaleString()
                          : "-"}
                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

        <div
          style={{
            textAlign: "right",
            marginTop: "20px",
            color: "#666"
          }}
        >
          Last Updated :
          {" "}
          {new Date().toLocaleString()}
        </div>

      </div>
    </>
  );
}

function StatCard({
  title,
  value,
  color
}) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow:
          "0 4px 12px rgba(0,0,0,0.08)",
        borderTop:
          `5px solid ${color}`
      }}
    >
      <h3
        style={{
          color: "#666"
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: color,
          margin: 0
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default AuditLogs;