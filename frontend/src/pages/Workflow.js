
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Workflow() {

  const [workflow, setWorkflow] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadWorkflow();
  }, []);

  const loadWorkflow =
    async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res =
          await axios.get(
            "http://localhost:5000/api/workflow",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setWorkflow(
          res.data.workflow || []
        );

      } catch (error) {

        console.error(error);

      }
    };

  const filteredWorkflow =
    workflow.filter((item) =>
      JSON.stringify(item)
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  const approved =
    workflow.filter(
      w => w.status === "approved"
    ).length;

  const rejected =
    workflow.filter(
      w => w.status === "rejected"
    ).length;

  const pending =
    workflow.filter(
      w =>
        w.status !== "approved" &&
        w.status !== "rejected"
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
            Workflow Management
          </h1>

          <p>
            Monitor approval workflows
            across all documents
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
            title="Total Records"
            value={workflow.length}
            color="#1565C0"
          />

          <StatCard
            title="Approved"
            value={approved}
            color="#2E7D32"
          />

          <StatCard
            title="Rejected"
            value={rejected}
            color="#D32F2F"
          />

          <StatCard
            title="Pending"
            value={pending}
            color="#F9A825"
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
          <input
            type="text"
            placeholder="Search Workflow..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "12px",
              border:
                "1px solid #ddd",
              borderRadius: "8px"
            }}
          />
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
                <th>Document</th>
                <th>Approval Level</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Remarks</th>
                <th>Approved Date</th>
              </tr>
            </thead>

            <tbody>

              {filteredWorkflow.length === 0 ? (

                <tr>
                  <td
                    colSpan="7"
                    align="center"
                    style={{
                      padding: "30px"
                    }}
                  >
                    No Workflow Records Found
                  </td>
                </tr>

              ) : (

                filteredWorkflow.map(
                  (item) => (

                    <tr
                      key={item.id}
                      style={{
                        borderBottom:
                          "1px solid #eee"
                      }}
                    >

                      <td>
                        {item.id}
                      </td>

                      <td>
                        {item.file_name}
                      </td>

                      <td>
                        {item.approval_level}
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
                              item.status ===
                              "approved"
                                ? "#E8F5E9"
                                : item.status ===
                                  "rejected"
                                ? "#FDECEC"
                                : "#FFF8E1",

                            color:
                              item.status ===
                              "approved"
                                ? "#2E7D32"
                                : item.status ===
                                  "rejected"
                                ? "#D32F2F"
                                : "#F57F17"
                          }}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td>

                        {item.status ===
                        "approved"
                          ? "✅ Complete"
                          : item.status ===
                            "rejected"
                          ? "❌ Rejected"
                          : "⏳ In Progress"}

                      </td>

                      <td>
                        {item.remarks ||
                          "-"}
                      </td>

                      <td>
                        {item.approved_at
                          ? new Date(
                              item.approved_at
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
            marginTop: "20px",
            color: "#666",
            textAlign: "right"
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

export default Workflow;
