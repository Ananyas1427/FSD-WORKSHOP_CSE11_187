# Human Resource Management System — Project Report

## 1. Introduction

PeopleOS is a full-stack MERN Human Resource Management System (HRMS) for centralizing employee information and routine HR operations. It provides role-aware workspaces for Admin, Manager, and Employee users.

## 2. Objectives

- Maintain employee and department records with full CRUD operations.
- Record daily attendance and calculate working hours automatically.
- Submit, review, and track leave requests with annual balance validation.
- Generate monthly salary statements with printable pay slips.
- Present workforce metrics, charts, and notifications on a responsive dashboard.

## 3. Technology Stack

- **Frontend**: React 19, React Router, Axios, Vite 8, Recharts, Lucide Icons, and custom responsive CSS.
- **Backend**: Node.js, Express 5, Express Session, CORS, and Mongoose 9.
- **Database**: MongoDB Atlas (dedicated `hrms` database).
- **Authentication**: Express server-side HTTP-only sessions (`express-session`) and Node.js built-in `crypto.scrypt` password hashing with `timingSafeEqual`.

## 4. User Roles

- **Admin**: manages employees, login accounts, departments, attendance visibility, leave approvals/rejections, and monthly payroll generation.
- **Manager**: views assigned department/team information, marks personal attendance, applies for leave, and reviews team leave requests.
- **Employee**: views personal and department information, checks in/out, applies for leave, receives notifications, and views/prints personal salary slips.

## 5. Functional Modules

### Authentication and authorization
Session-based login/logout and role-aware API middleware (`requireAuth`, `allowRoles`). Passwords are stored as salted `scrypt` hashes, never plaintext.

### Employee management
Create, read, update, search, filter (by department and status), create Employee/Manager logins, and delete employee records. Records with historical attendance, leave, payroll, or manager links are safely deactivated (`Inactive`) instead of erasing history.

### Department management
Create and update departments, assign active Manager accounts as department leads, and track department headcount.

### Attendance
Employees and managers check in and check out once per day. The backend stores IST dates and timestamps, calculates hours worked, blocks duplicate check-ins, and supports monthly history filtering and employee search.

### Leave management
Employees and managers request Casual (12 days), Sick (10 days), and Earned (15 days) leave. The system validates date ranges, blocks past or overlapping dates, checks remaining annual balance, and lets Managers/Admins approve or reject requests while triggering employee notifications.

### Payroll and printable salary slips
Admins generate monthly salary slips using a transparent formula (80% basic, 20% allowances, 10% of basic as deductions). Duplicate employee-month slips are blocked via compound unique index. Employees and Admins can view and print / save salary slips as PDF via browser print styles.

### Dashboard and notifications
Summarizes total/active employees, today's presence, pending leaves, monthly payroll total, department distribution bar chart, daily attendance chart, and unread employee notifications.

## 6. Database Design

MongoDB collections inside `hrms`: `users`, `employees`, `departments`, `attendances`, `leaves`, `payrolls`, and `notifications`. See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) and [ER_DIAGRAM.md](./ER_DIAGRAM.md) for relationships and indexes.

## 7. Validation and Error Handling

Both frontend forms and backend API routes validate required fields, email formats, dates, ObjectIds, numeric bounds, role permissions, and unique constraints, returning clear HTTP status codes and inline feedback banners.

## 8. Running the Application

Follow the setup steps in [README.md](./README.md). Configure `backend/.env` with your MongoDB Atlas URI, run `npm run seed` in `backend/`, and start both backend (port `5000`) and frontend (port `5173`).

## 9. Limitations and Future Scope

This academic implementation uses Express's in-memory session store, which is intended for local/demo use rather than multi-instance production scaling. Payroll rules are illustrative academic policies rather than statutory tax calculations. Future enhancements could include persistent MongoDB session storage, email alerts, file uploads, and Excel/CSV exports.

## 10. Conclusion

The project demonstrates an end-to-end MERN HR workflow with role-based access control, MongoDB Atlas persistence, employee and department management, attendance tracking, leave approvals, payroll generation, printable salary slips, and dashboard analytics.
