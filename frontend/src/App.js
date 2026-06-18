import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import Login from "./components/Login";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Documents from "./pages/Documents";
import UploadDocument from "./pages/UploadDocument";
import RfpQueries from "./pages/RfpQueries";
import Notifications from "./pages/Notifications";
import Workflow from "./pages/Workflow";
import AuditLogs from "./pages/AuditLogs";
import Users from "./pages/Users";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ProjectTeamManagement from "./pages/ProjectTeamManagement";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/" />;
}

function Layout() {
  const location = useLocation();

  const isLoginPage = location.pathname === "/";

  const isLoggedIn = localStorage.getItem("token");

  return (
    <>
      {!isLoginPage && isLoggedIn && <Sidebar />}

      <div
        style={{
          marginLeft: !isLoginPage && isLoggedIn ? "260px" : "0",
          minHeight: "100vh",
          background: "#F4F6F9",
          transition: "all 0.3s ease"
        }}
      >
        <Routes>
          {/* LOGIN */}
          <Route 
            path="/" 
            element={<Login />} 
          />

          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* PROJECTS */}
          <Route
            path="/projects"
            element={
              <ProtectedRoute>
                <Projects />
              </ProtectedRoute>
            }
          />

          {/* PROJECT TEAM */}
          <Route
            path="/project-team"
            element={
              <ProtectedRoute>
                <ProjectTeamManagement />
              </ProtectedRoute>
            }
          />

          {/* DOCUMENTS */}
          <Route
            path="/documents"
            element={
              <ProtectedRoute>
                <Documents />
              </ProtectedRoute>
            }
          />

          {/* UPLOAD */}
          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <UploadDocument />
              </ProtectedRoute>
            }
          />

          {/* RFP */}
          <Route
            path="/rfpqueries"
            element={
              <ProtectedRoute>
                <RfpQueries />
              </ProtectedRoute>
            }
          />

          {/* NOTIFICATIONS */}
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />

          {/* WORKFLOW */}
          <Route
            path="/workflow"
            element={
              <ProtectedRoute>
                <Workflow />
              </ProtectedRoute>
            }
          />

          {/* AUDIT */}
          <Route
            path="/audit"
            element={
              <ProtectedRoute>
                <AuditLogs />
              </ProtectedRoute>
            }
          />

          {/* USERS */}
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
            }
          />

          {/* PROFILE */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* SETTINGS */}
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* UNKNOWN URL */}
          <Route
            path="*"
            element={
              <Navigate
                to={isLoggedIn ? "/dashboard" : "/"}
              />
            }
          />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;