import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Users() {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [roleId, setRoleId] = useState("");
  const [departmentId, setDepartmentId] = useState("");

  const [excelFile, setExcelFile] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data.users || []);
    } catch (error) {
      console.error(error);
    }
  };

  const createUser = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/users",
        {
          employee_id:   employeeId,
          name,
          email,
          password,
          phone,
          role_id:       Number(roleId),
          department_id: Number(departmentId)
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("User Created Successfully");
      setEmployeeId("");
      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
      setRoleId("");
      setDepartmentId("");
      setShowForm(false);
      loadUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed To Create User");
    }
  };

  const disableUser = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/users/disable/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("User Disabled");
      loadUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Disable Failed");
    }
  };

  const enableUser = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/users/enable/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("User Enabled");
      loadUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Enable Failed");
    }
  };

  const importUsers = async () => {
    if (!excelFile) {
      alert("Select Excel File");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", excelFile);
      await axios.post(
        "http://localhost:5000/api/import/users",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );
      alert("Users Imported Successfully");
      loadUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Import Failed");
    }
  };

  const filteredUsers = users.filter((user) =>
    JSON.stringify(user).toLowerCase().includes(search.toLowerCase())
  );

  const activeUsers   = users.filter((u) => u.status === "active").length;
  const inactiveUsers = users.filter((u) => u.status === "inactive").length;

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px", background: "#F4F6F9", minHeight: "100vh" }}>

        {/* ── Header Banner ── */}
        <div
          style={{
            background:   "linear-gradient(135deg,#002B5B,#004A99)",
            color:        "white",
            padding:      "25px",
            borderRadius: "15px",
            marginBottom: "25px"
          }}
        >
          <h1>Users Management</h1>
          <p>Hindustan Shipyard Limited</p>
        </div>

        {/* ── KPI Cards ── */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap:                 "20px",
            marginBottom:        "25px"
          }}
        >
          <StatCard title="Total Users"    value={users.length}  />
          <StatCard title="Active Users"   value={activeUsers}   />
          <StatCard title="Inactive Users" value={inactiveUsers} />
        </div>

        {/* ── Toolbar ── */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          <button onClick={() => setShowForm(!showForm)}>+ Add User</button>
          <button onClick={loadUsers}>Refresh</button>
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setExcelFile(e.target.files[0])}
          />
          <button onClick={importUsers}>Import Users</button>
        </div>

        {/* ── Create User Form ── */}
        {showForm && (
          <div
            style={{
              background:   "white",
              padding:      "20px",
              borderRadius: "12px",
              marginBottom: "20px"
            }}
          >
            <h3>Create User</h3>

            <input
              placeholder="Employee ID"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={inputStyle}
            />

            {/* Role Dropdown */}
            <select
              value={roleId}
              onChange={(e) => setRoleId(Number(e.target.value))}
              style={inputStyle}
            >
              <option value="">Select Role</option>
              <option value="1">Super Admin</option>
              <option value="2">Project Admin</option>
              <option value="3">Department Admin</option>
              <option value="4">User</option>
            </select>

            {/* Department Dropdown */}
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(Number(e.target.value))}
              style={inputStyle}
            >
              <option value="">Select Department</option>
              <option value="1">Electrical</option>
              <option value="2">Outfit</option>
              <option value="3">Piping</option>
              <option value="4">Machinery</option>
              <option value="5">Hull</option>
            </select>

            <button onClick={createUser}>Save User</button>
          </div>
        )}

        {/* ── Search ── */}
        <input
          type="text"
          placeholder="Search Users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "100%", padding: "12px", marginBottom: "20px" }}
        />

        {/* ── Users Table ── */}
        <div
          style={{
            background:   "white",
            padding:      "15px",
            borderRadius: "12px",
            overflowX:    "auto"
          }}
        >
          <table width="100%" cellPadding="10">
            <thead>
              <tr style={{ background: "#002B5B", color: "white" }}>
                <th>ID</th>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.employee_id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.department_name}</td>
                  <td>{user.role_name}</td>
                  <td>{user.status}</td>
                  <td>
                    {user.status === "active" ? (
                      <button onClick={() => disableUser(user.id)}>
                        Disable
                      </button>
                    ) : (
                      <button onClick={() => enableUser(user.id)}>
                        Enable
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </>
  );
}

function StatCard({ title, value }) {
  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "12px" }}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}

const inputStyle = {
  width:        "100%",
  padding:      "12px",
  marginBottom: "12px",
  border:       "1px solid #ddd",
  borderRadius: "8px",
  boxSizing:    "border-box"
};

export default Users;