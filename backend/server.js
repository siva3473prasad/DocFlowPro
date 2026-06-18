const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();
require("./config/db");

const app = express();

/* =====================================
   ROUTES
===================================== */

const authRoutes = require("./routes/authRoutes");
const importRoutes = require("./routes/importRoutes");
const documentRoutes = require("./routes/documentRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const approvalRoutes = require("./routes/approvalRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const workflowRoutes = require("./routes/workflowRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const auditRoutes = require("./routes/auditRoutes");
const versionRoutes = require("./routes/versionRoutes");
const commentRoutes = require("./routes/commentRoutes");
const searchRoutes = require("./routes/searchRoutes");
const passwordRoutes = require("./routes/passwordRoutes");
const profileRoutes = require("./routes/profileRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");
const rfpQueryRoutes = require("./routes/rfpQueryRoutes");
const settingsRoutes = require("./routes/settingsRoutes");

const { verifyToken } = require("./middleware/authMiddleware");

/* =====================================
   MIDDLEWARE
===================================== */

app.use(
  cors({
    origin: true,
    credentials: true
  })
);

app.use(express.json({ limit: "50mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb"
  })
);

/* =====================================
   STATIC FILES
===================================== */

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

/* =====================================
   HOME
===================================== */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    application: "HSL RFP Queries Portal",
    version: "1.0.0",
    status: "Running"
  });
});

/* =====================================
   HEALTH CHECK
===================================== */

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend Running",
    timestamp: new Date()
  });
});

/* =====================================
   API ROUTES
===================================== */

app.use("/api/auth", authRoutes);
app.use("/api/import", importRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/approvals", approvalRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/workflow", workflowRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/versions", versionRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/password", passwordRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/rfp-queries", rfpQueryRoutes);
app.use("/api/settings", settingsRoutes);

/* =====================================
   JWT TEST
===================================== */

app.get(
  "/api/test",
  verifyToken,
  (req, res) => {
    res.status(200).json({
      success: true,
      user: req.user
    });
  }
);

/* =====================================
   404 HANDLER
===================================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

/* =====================================
   GLOBAL ERROR HANDLER
===================================== */

app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

/* =====================================
   SERVER
===================================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("====================================");
  console.log("🚀 HSL RFP Queries Portal Started");
  console.log(`🌐 Port : ${PORT}`);
  console.log("📁 Upload Module Ready");
  console.log("📊 Dashboard Ready");
  console.log("📄 RFP Query Module Ready");
  console.log("🔔 Notification Module Ready");
  console.log("👥 User Module Ready");
  console.log("====================================");
});