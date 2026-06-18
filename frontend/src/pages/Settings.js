import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [settings, setSettings] = useState({
    portalName: "HSL RFP Queries Portal",
    organization: "Hindustan Shipyard Limited",
    version: "1.0",
    notifications: true,
    emailAlerts: true,
    sessionTimeout: 30,
    maxUploadSize: 50,
    smtpHost: "smtp.gmail.com",
    smtpPort: "587",
    smtpEmail: "",
    passwordLength: 8
  });

  const handleChange = (field, value) => {
    setSettings({
      ...settings,
      [field]: value
    });
  };

  const saveSettings = () => {
    alert("Settings Saved Successfully");
    console.log(settings);
  };

  const systemReset = async () => {
    const confirmReset = window.confirm(
      "WARNING: This will delete all queries, documents, notifications and audit logs. Continue?"
    );

    if (!confirmReset) return;

    try {
      const token = localStorage.getItem("token");

      const res = await axios.delete(
        "http://localhost:5000/api/settings/system-reset",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Reset Failed");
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
        <div
          style={{
            background: "linear-gradient(135deg,#002B5B,#004A99)",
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
            System Settings
          </h1>

          <p>Configure portal preferences</p>
        </div>

        {/* Portal Information */}

        <div style={cardStyle}>
          <h2>Portal Information</h2>

          <input
            value={settings.portalName}
            onChange={(e) => handleChange("portalName", e.target.value)}
            style={inputStyle}
            placeholder="Portal Name"
          />

          <input
            value={settings.organization}
            onChange={(e) => handleChange("organization", e.target.value)}
            style={inputStyle}
            placeholder="Organization"
          />

          <input
            value={settings.version}
            onChange={(e) => handleChange("version", e.target.value)}
            style={inputStyle}
            placeholder="Version"
          />
        </div>

        {/* Notification Settings */}

        <div style={cardStyle}>
          <h2>Notifications</h2>

          <label>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => handleChange("notifications", e.target.checked)}
            />{" "}
            Enable Notifications
          </label>

          <br />
          <br />

          <label>
            <input
              type="checkbox"
              checked={settings.emailAlerts}
              onChange={(e) => handleChange("emailAlerts", e.target.checked)}
            />{" "}
            Enable Email Alerts
          </label>
        </div>

        {/* Security Settings */}

        <div style={cardStyle}>
          <h2>Security Settings</h2>

          <label>Session Timeout (Minutes)</label>

          <input
            type="number"
            value={settings.sessionTimeout}
            onChange={(e) => handleChange("sessionTimeout", e.target.value)}
            style={inputStyle}
          />

          <label>Minimum Password Length</label>

          <input
            type="number"
            value={settings.passwordLength}
            onChange={(e) => handleChange("passwordLength", e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Upload Settings */}

        <div style={cardStyle}>
          <h2>File Upload Settings</h2>

          <label>Max Upload Size (MB)</label>

          <input
            type="number"
            value={settings.maxUploadSize}
            onChange={(e) => handleChange("maxUploadSize", e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* SMTP */}

        <div style={cardStyle}>
          <h2>Email Configuration</h2>

          <input
            placeholder="SMTP Host"
            value={settings.smtpHost}
            onChange={(e) => handleChange("smtpHost", e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="SMTP Port"
            value={settings.smtpPort}
            onChange={(e) => handleChange("smtpPort", e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="SMTP Email"
            value={settings.smtpEmail}
            onChange={(e) => handleChange("smtpEmail", e.target.value)}
            style={inputStyle}
          />
        </div>

        <button
          onClick={saveSettings}
          style={{
            background: "#002B5B",
            color: "white",
            border: "none",
            padding: "14px 25px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "20px"
          }}
        >
          Save Settings
        </button>

        {/* System Maintenance Section - Super Admin Only */}
        {user.role_id === 1 && (
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "15px",
              marginTop: "40px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
            }}
          >
            <h2
              style={{
                color: "#D32F2F",
                marginTop: 0
              }}
            >
              System Maintenance
            </h2>

            <p>Super Admin Only</p>

            <button
              onClick={systemReset}
              style={{
                background: "#D32F2F",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Full System Reset
            </button>
          </div>
        )}
      </div>
    </>
  );
}

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "15px",
  marginBottom: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "15px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box"
};

export default Settings;