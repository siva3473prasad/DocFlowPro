import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function RfpQueries() {
  const [queries, setQueries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [loading, setLoading] = useState(false);
  const [excelFile, setExcelFile] = useState(null);
  const [importResult, setImportResult] = useState(null);

  // Role detection
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user.role_name || user.role || "";

  // Add Query state
  const [newQuery, setNewQuery] = useState({
    project_id: "",
    sr_no: "",
    section_name: "",
    ref_para_no: "",
    para_heading: "",
    description: ""
  });

  useEffect(() => {
    loadQueries();
    loadProjects();
  }, []);

  /* ─── loaders ─── */
  const loadQueries = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/rfp-queries",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQueries(res.data.queries || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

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
  const addQuery = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/rfp-queries",
        newQuery,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Query Added Successfully");
      setNewQuery({
        project_id: "",
        sr_no: "",
        section_name: "",
        ref_para_no: "",
        para_heading: "",
        description: ""
      });
      loadQueries();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add query");
    }
  };

  /* ── Import Excel — shows per-row success/failure detail ── */
  const uploadExcel = async () => {
    if (!newQuery.project_id) {
      alert("Please select a project first (use the project dropdown in Add New Query)");
      return;
    }
    if (!excelFile) {
      alert("Please select an Excel file");
      return;
    }
    setImportResult(null);

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", excelFile);
      formData.append("project_id", newQuery.project_id);

      const res = await axios.post(
        "http://localhost:5000/api/import/rfp",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      const { imported, totalRecords, failedRecords } = res.data;

      setImportResult({ imported, totalRecords, failedRecords });

      loadQueries();

    } catch (error) {
      alert(error.response?.data?.message || "Import Failed");
    }
  };

  /* ── Save HSL Query — available to ALL roles ── */
  const updateQuery = async (query) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/rfp-queries/${query.id}`,
        {
          vendor_description: query.vendor_description,
          hsl_query: query.hsl_query
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Saved");
    } catch {
      alert("Update Failed");
    }
  };

  const submitQuery = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/rfp-queries/${id}/submit`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadQueries();
    } catch {
      alert("Submit Failed");
    }
  };

  const approveQuery = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/rfp-queries/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadQueries();
    } catch (err) {
      alert("Approval failed");
    }
  };

  const rejectQuery = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/rfp-queries/${id}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadQueries();
    } catch (err) {
      alert("Reject failed");
    }
  };

  const deleteQuery = async (id) => {
    if (!window.confirm("Delete this query?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `http://localhost:5000/api/rfp-queries/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadQueries();
    } catch {
      alert("Delete Failed");
    }
  };

  /* ─── helpers ─── */
  const handleChange = (id, field, value) => {
    setQueries(
      queries.map((q) =>
        q.id === id ? { ...q, [field]: value } : q
      )
    );
  };

  const filteredQueries = queries.filter((q) => {
    const matchesSearch =
      JSON.stringify(q).toLowerCase().includes(search.toLowerCase());
    const matchesProject =
      !selectedProject || q.project_id === Number(selectedProject);
    return matchesSearch && matchesProject;
  });

  const approved = queries.filter((q) => q.status === "approved").length;
  const rejected = queries.filter((q) => q.status === "rejected").length;
  const pending = queries.filter(
    (q) => q.status !== "approved" && q.status !== "rejected"
  ).length;

  /* ─── status helpers ─── */
  const statusLabel = (status) =>
    status === "rejected" ? "Duplicated" : status;
  
  const statusColor = (status) => {
    if (status === "approved") return "green";
    if (status === "rejected") return "red";
    return "#f39c12";
  };

  /* ─── shared input style ─── */
  const inputStyle = {
    padding: "10px",
    marginRight: "10px",
    marginBottom: "8px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    width: "150px"
  };

  /* ════════════════════════════════════ */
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
        {/* ── Header Banner ── */}
        <div
          style={{
            background: "linear-gradient(135deg,#002B5B,#004A99)",
            color: "white",
            padding: "25px",
            borderRadius: "15px",
            marginBottom: "25px"
          }}
        >
          <h1>RFP Query Workflow Portal</h1>
          <p>Hindustan Shipyard Limited</p>
        </div>

        {/* ── KPI Cards ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "20px"
          }}
        >
          <Card title="Total Queries" value={queries.length} color="#1565C0" />
          <Card title="Approved" value={approved} color="#2E7D32" />
          <Card title="Duplicated" value={rejected} color="#D32F2F" />
          <Card title="Pending" value={pending} color="#F9A825" />
        </div>

        {/* ── Add New Query Form ── */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px"
          }}
        >
          <h3>Add New Query</h3>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
            {/* Project Dropdown — also drives Import Excel project */}
            <select
              value={newQuery.project_id}
              onChange={(e) =>
                setNewQuery({ ...newQuery, project_id: e.target.value })
              }
              style={{ ...inputStyle, width: "220px" }}
            >
              <option value="">Select Project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.project_code} - {project.project_name}
                </option>
              ))}
            </select>

            <input
              placeholder="Sr No"
              value={newQuery.sr_no}
              style={inputStyle}
              onChange={(e) =>
                setNewQuery({ ...newQuery, sr_no: e.target.value })
              }
            />

            <input
              placeholder="Section"
              value={newQuery.section_name}
              style={inputStyle}
              onChange={(e) =>
                setNewQuery({ ...newQuery, section_name: e.target.value })
              }
            />

            <input
              placeholder="Ref Para"
              value={newQuery.ref_para_no}
              style={inputStyle}
              onChange={(e) =>
                setNewQuery({ ...newQuery, ref_para_no: e.target.value })
              }
            />

            <input
              placeholder="Para Heading"
              value={newQuery.para_heading}
              style={inputStyle}
              onChange={(e) =>
                setNewQuery({ ...newQuery, para_heading: e.target.value })
              }
            />

            <input
              placeholder="Description"
              value={newQuery.description}
              style={inputStyle}
              onChange={(e) =>
                setNewQuery({ ...newQuery, description: e.target.value })
              }
            />

            <button
              onClick={addQuery}
              style={{
                background: "#002B5B",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer",
                marginBottom: "8px"
              }}
            >
              Add Query
            </button>
          </div>
        </div>

        {/* ── Import / Filter / Search / Export ── */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px"
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "15px",
              flexWrap: "wrap",
              alignItems: "center"
            }}
          >
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => {
                setExcelFile(e.target.files[0]);
                setImportResult(null);
              }}
            />

            <button
              onClick={uploadExcel}
              style={{
                background: "#1565C0",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Import Excel
            </button>

            <button
              onClick={loadQueries}
              style={{
                background: "#555",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Refresh
            </button>

            <button
              onClick={() => {
                const token = localStorage.getItem("token");
                window.open(
                  `http://localhost:5000/api/rfp-queries/export/excel?token=${token}`,
                  "_blank"
                );
              }}
              style={{
                background: "#2E7D32",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Export Excel
            </button>
          </div>

          {/* ── Import Result Panel ── */}
          {importResult && (
            <div
              style={{
                border: `1px solid ${importResult.imported === importResult.totalRecords ? "#2E7D32" : "#f39c12"}`,
                borderRadius: "8px",
                padding: "14px 18px",
                marginBottom: "15px",
                background: importResult.imported === importResult.totalRecords ? "#f0fff4" : "#fffbf0"
              }}
            >
              <p style={{ margin: "0 0 8px", fontWeight: "bold", fontSize: "15px" }}>
                {importResult.imported === importResult.totalRecords
                  ? `✅ All ${importResult.totalRecords} rows imported successfully!`
                  : `⚠️ Imported ${importResult.imported} of ${importResult.totalRecords} rows`}
              </p>

              {importResult.failedRecords.length > 0 && (
                <>
                  <p style={{ margin: "0 0 6px", color: "#c0392b", fontWeight: "600" }}>
                    ❌ {importResult.failedRecords.length} row(s) skipped:
                  </p>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "13px"
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#fdecea" }}>
                        <th style={{ padding: "6px 10px", textAlign: "left", border: "1px solid #f5c6c6" }}>
                          Excel Row
                        </th>
                        <th style={{ padding: "6px 10px", textAlign: "left", border: "1px solid #f5c6c6" }}>
                          Reason
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {importResult.failedRecords.map((f, i) => (
                        <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#fdf5f5" }}>
                          <td style={{ padding: "5px 10px", border: "1px solid #f5c6c6" }}>
                            Row {f.row}
                          </td>
                          <td style={{ padding: "5px 10px", border: "1px solid #f5c6c6", color: "#c0392b" }}>
                            {f.reason}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {importResult.failedRecords.every(f =>
                    f.reason?.toLowerCase().includes("duplicate")
                  ) && (
                    <p style={{ marginTop: "10px", color: "#7f8c8d", fontSize: "13px" }}>
                      💡 These SR numbers already exist in this project. Delete the existing
                      records first if you want to re-import them.
                    </p>
                  )}
                </>
              )}

              <button
                onClick={() => setImportResult(null)}
                style={{
                  marginTop: "10px",
                  padding: "4px 12px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  cursor: "pointer",
                  background: "white",
                  fontSize: "12px"
                }}
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Project filter */}
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #ddd"
            }}
          >
            <option value="">All Projects</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.project_code} - {project.project_name}
              </option>
            ))}
          </select>

          {/* Search */}
          <input
            type="text"
            placeholder="Search Queries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              boxSizing: "border-box"
            }}
          />
        </div>

        {/* ── Queries Table ── */}
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "15px",
            overflowX: "auto"
          }}
        >
          {loading ? (
            <h3>Loading...</h3>
          ) : (
            <table
              width="100%"
              cellPadding="10"
              style={{ borderCollapse: "collapse" }}
            >
              <thead>
                <tr style={{ background: "#002B5B", color: "white" }}>
                  <th>Project</th>
                  <th>Submitted By</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Sr No</th>
                  <th>Section</th>
                  <th>Ref Para</th>
                  <th>Para Heading</th>
                  <th>Description</th>
                  <th>HSL Query</th>
                  <th>Status</th>
                  <th>Dept Approved By</th>
                  <th>Project Approved By</th>
                  <th>Final Approved By</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredQueries.map((q) => (
                  <tr key={q.id} style={{ borderBottom: "1px solid #eee" }}>
                    {/* Project */}
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.project_name
                        ? `${q.project_code} - ${q.project_name}`
                        : "—"}
                    </td>

                    {/* Submitter & Department */}
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.created_by_name || "—"}
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.department_name || "—"}
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.created_at
                        ? new Date(q.created_at).toLocaleDateString()
                        : "—"}
                    </td>

                    {/* Original Query Fields */}
                    <td>{q.sr_no}</td>
                    <td>{q.section_name}</td>
                    <td>{q.ref_para_no}</td>
                    <td>{q.para_heading}</td>
                    <td>{q.description}</td>

                    {/* HSL Query — editable by everyone */}
                    <td>
                      <textarea
                        rows="3"
                        value={q.hsl_query || ""}
                        onChange={(e) =>
                          handleChange(q.id, "hsl_query", e.target.value)
                        }
                        style={{ width: "160px" }}
                      />
                    </td>

                    {/* Status badge */}
                    <td>
                      <span
                        style={{
                          padding: "5px 10px",
                          borderRadius: "20px",
                          color: "white",
                          background: statusColor(q.status),
                          whiteSpace: "nowrap"
                        }}
                      >
                        {statusLabel(q.status)}
                      </span>
                    </td>

                    {/* Approval Tracking Columns */}
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.dept_admin_name || "—"}
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.project_admin_name || "—"}
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {q.super_admin_name || "—"}
                    </td>

                    {/* ── Actions ── */}
                    <td style={{ whiteSpace: "nowrap" }}>
                      {/* Save visible to ALL roles (hidden only when finally approved) */}
                      {q.status !== "approved" && (
                        <button
                          onClick={() => updateQuery(q)}
                          style={{
                            display: "block",
                            marginBottom: "4px",
                            padding: "4px 10px",
                            cursor: "pointer"
                          }}
                        >
                          Save
                        </button>
                      )}

                      {/* USER — submit + delete on draft */}
                      {(role === "user" || role === "User") && (
                        <>
                          {q.status === "draft" && (
                            <button
                              onClick={() => submitQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Submit
                            </button>
                          )}
                          {q.status === "draft" && (
                            <button
                              onClick={() => deleteQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Delete
                            </button>
                          )}
                        </>
                      )}

                      {/* DEPARTMENT ADMIN */}
                      {(role === "department_admin" || role === "Department Admin") &&
                        q.status === "submitted" && (
                          <>
                            <button
                              onClick={() => approveQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => rejectQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Reject
                            </button>
                          </>
                        )}

                      {/* PROJECT ADMIN */}
                      {(role === "project_admin" || role === "Project Admin") &&
                        q.status === "dept_reviewed" && (
                          <>
                            <button
                              onClick={() => approveQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => rejectQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Duplicate
                            </button>
                          </>
                        )}

                      {/* SUPER ADMIN */}
                      {(role === "super_admin" || role === "System Super Admin") &&
                        q.status === "project_reviewed" && (
                          <>
                            <button
                              onClick={() => approveQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Final Approve
                            </button>
                            <button
                              onClick={() => rejectQuery(q.id)}
                              style={{ display: "block", marginBottom: "4px", padding: "4px 10px", cursor: "pointer" }}
                            >
                              Duplicate
                            </button>
                          </>
                        )}

                      {/* Final approved indicator */}
                      {q.status === "approved" && (
                        <span style={{ color: "green", fontWeight: "bold" }}>
                          Approved ✓
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        borderTop: `5px solid ${color}`,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
      }}
    >
      <h3 style={{ margin: "0 0 10px 0" }}>{title}</h3>
      <h1 style={{ color: color, margin: 0 }}>{value}</h1>
    </div>
  );
}

export default RfpQueries;