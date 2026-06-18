import { useState } from "react";
import axios from "axios";
import logo from "../assets/hsl-logo.png";

function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const login = async () => {

    try {

      const response =
        await axios.post(
          "http://localhost:5000/api/auth/login",
          {
            email,
            password
          }
        );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.data.user
        )
      );

      window.location.href =
        "/dashboard";

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#001F4D,#004A99)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px"
      }}
    >

      <div
        style={{
          width: "1100px",
          display: "flex",
          background: "white",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow:
            "0 15px 40px rgba(0,0,0,0.3)"
        }}
      >

        {/* LEFT SIDE */}

        <div
          style={{
            flex: 1,
            background:
              "linear-gradient(135deg,#002B5B,#004A99)",
            color: "white",
            padding: "50px"
          }}
        >

          <img
            src={logo}
            alt="HSL Logo"
            style={{
              width: "120px"
            }}
          />

          <h1>
            Hindustan Shipyard Limited
          </h1>

          <h3
            style={{
              color: "#FFD700"
            }}
          >
            Document Workflow
            Management System
          </h3>

          <p
            style={{
              lineHeight: "1.8",
              marginTop: "30px"
            }}
          >
            Centralized platform for
            document control,
            project management,
            workflow approvals,
            audit tracking and
            departmental collaboration.
          </p>

          <div
            style={{
              marginTop: "40px"
            }}
          >
            <h3>Portal Features</h3>

            <p>✓ Document Management</p>
            <p>✓ Workflow Tracking</p>
            <p>✓ Audit Logs</p>
            <p>✓ User Management</p>
            <p>✓ Notifications</p>
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div
          style={{
            flex: 1,
            padding: "60px"
          }}
        >

          <h1
            style={{
              color: "#002B5B"
            }}
          >
            Welcome Back
          </h1>

          <p
            style={{
              color: "#777"
            }}
          >
            Sign in to continue
          </p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "20px",
              border:
                "1px solid #ddd",
              borderRadius: "8px"
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "15px",
              border:
                "1px solid #ddd",
              borderRadius: "8px"
            }}
          />

          <button
            onClick={login}
            style={{
              width: "100%",
              marginTop: "25px",
              background: "#002B5B",
              color: "white",
              border: "none",
              padding: "14px",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Login
          </button>

          <div
            style={{
              marginTop: "25px",
              color: "#666"
            }}
          >
            <strong>Demo Login</strong>

            <br /><br />

            Email:
            admin@docflowpro.com

            <br />

            Password:
            Admin@123
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;