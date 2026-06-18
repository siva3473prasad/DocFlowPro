# DocFlowPro
## Hindustan Shipyard Limited - Document Workflow Management System

### Project Overview

DocFlowPro is a centralized web-based document workflow management system developed for Hindustan Shipyard Limited (HSL).

The system provides secure document management, project administration, workflow approvals, RFP query management, notifications, audit logging, and role-based access control.

---

## Key Features

### User Management
- Super Admin
- Project Admin
- Department Admin
- End Users

### Project Management
- Create Projects
- Assign Teams
- Track Project Status
- Project Completion Management

### Document Management
- Upload Documents
- Download Documents
- Department-wise Access
- Document Repository

### RFP Query Management
- Create Queries
- Department Routing
- Status Tracking
- Query Resolution Workflow

### Workflow System
- Submission Tracking
- Approval Process
- Rejection Handling
- Audit Trail

### Notifications
- System Notifications
- User Alerts
- Activity Tracking

### Security
- JWT Authentication
- Password Encryption (bcrypt)
- Role Based Authorization
- Session Management

---

## Technology Stack

### Frontend
- React.js
- Axios
- React Router
- CSS

### Backend
- Node.js
- Express.js

### Database
- MySQL 8.0

### Authentication
- JWT
- bcryptjs

---

## Project Structure

```text
DocFlowPro/
│
├── backend/
├── frontend/
├── database/
├── .gitignore
└── README.md
```

---

## User Roles

### Super Admin
- Full System Access
- User Management
- Project Management
- System Reset
- Audit Review

### Project Admin
- Manage Assigned Projects
- Assign Departments
- Review Submissions

### Department Admin
- Department Management
- Document Review
- Query Handling

### User
- Upload Documents
- Submit Queries
- View Assigned Projects

---

## Database

Main Tables:

- users
- roles
- departments
- projects
- project_assignments
- documents
- rfp_queries
- notifications
- audit_logs

---

## Security Features

- Password Hashing
- JWT Authentication
- Role Based Access Control
- Secure API Access
- Audit Logging

---

## Deployment

Backend:

```bash
cd backend
npm install
npm start
```

Frontend:

```bash
cd frontend
npm install
npm start
```

---

## Developed For

Hindustan Shipyard Limited (HSL)

Document Workflow Management System

Version 1.0

---

## Author

Sanapala Siva Prasad

Vellore Institute of Technology (VIT)

Electronics and Communication Engineering

---

## License

Internal Project – Hindustan Shipyard Limited
