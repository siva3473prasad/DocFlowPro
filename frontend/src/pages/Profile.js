import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Profile() {

  const [profile, setProfile] = useState(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const profileData = res.data.profile || {};

      setProfile(profileData);
      setName(profileData.name || "");
      setPhone(profileData.phone || "");

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to load profile"
      );

    }
  };

  const updateProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/profile",
        {
          name,
          phone
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Profile Updated Successfully");

      loadProfile();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Profile Update Failed"
      );

    }
  };

  const changePassword = async () => {

    if (!password) {
      alert("Please Enter New Password");
      return;
    }

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/password/change",
        {
          password
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Password Changed Successfully");

      setPassword("");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Password Change Failed"
      );

    }
  };

  if (!profile) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "30px" }}>
          Loading Profile...
        </div>
      </>
    );
  }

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
          <h1 style={{ margin: 0 }}>
            My Profile
          </h1>

          <p>
            Hindustan Shipyard Limited
          </p>
        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >

          <h2
            style={{
              color: "#002B5B",
              marginBottom: "20px"
            }}
          >
            Profile Information
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "15px"
            }}
          >

            <div>
              <label>Employee ID</label>
              <input
                value={profile?.employee_id || ""}
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label>Email</label>
              <input
                value={profile?.email || ""}
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label>Name</label>
              <input
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                style={inputStyle}
              />
            </div>

            <div>
              <label>Phone</label>
              <input
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                style={inputStyle}
              />
            </div>

            <div>
              <label>Department</label>
              <input
                value={
                  profile?.department_name || "-"
                }
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label>Role</label>
              <input
                value={
                  profile?.role_name || "-"
                }
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label>Status</label>
              <input
                value={
                  profile?.status || "-"
                }
                disabled
                style={inputStyle}
              />
            </div>

            <div>
              <label>Manager</label>
              <input
                value={
                  profile?.manager_name || "-"
                }
                disabled
                style={inputStyle}
              />
            </div>

          </div>

          <button
            onClick={updateProfile}
            style={saveButton}
          >
            Save Profile
          </button>

        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            marginTop: "25px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >

          <h2
            style={{
              color: "#002B5B"
            }}
          >
            Change Password
          </h2>

          <input
            type="password"
            placeholder="Enter New Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={inputStyle}
          />

          <button
            onClick={changePassword}
            style={passwordButton}
          >
            Change Password
          </button>

        </div>

      </div>
    </>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "6px",
  marginBottom: "12px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box"
};

const saveButton = {
  background: "#002B5B",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "10px"
};

const passwordButton = {
  background: "#2E7D32",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer"
};

export default Profile;