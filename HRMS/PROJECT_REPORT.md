# Human Resource Management System — Project Report

## 1. Introduction

The Human Resource Management System (HRMS) is a web application for centralizing employee information and routine HR operations. It provides role-aware interfaces for Admin, Manager and Employee users.

## 2. Objectives

- Maintain employee and department records.
- Record daily attendance and calculate working hours.
- Submit, review and track leave requests.
- Generate monthly salary statements.
- Present workforce and operational summaries on a dashboard.

## 3. Technology Stack

- Frontend: React, React Router, Axios, Vite, Recharts and CSS.
- Backend: Node.js, Express and Mongoose.
- Database: MongoDB.
- Authentication: Express server-side sessions and Node.js `crypto.scrypt` password hashing. JWT and bcrypt are intentionally not used in this version.

## 4. User Roles

- Admin: manages employees, accounts, departments, attendance visibility, leave decisions and payroll.
- Manager: views assigned team information and reviews team leave requests.
- Employee: views personal information, marks attendance, applies for leave and views personal payroll history.

## 5. Functional Modules

### Authentication and authorization
Session-based login/logout and role-aware API authorization. Passwords are stored as scrypt-derived hashes, not plaintext.

### Employee management
Create, update, search, filter, view and delete employee records. Records with historical transactions are deactivated instead of physically removed.

### Department management
Create and update departments, assign manager accounts and view department membership.

### Attendance
Employees and managers can check in and check out. The system stores the date and timestamps, calculates hours, prevents duplicate daily attendance and provides monthly history.

### Leave management
Employees and managers can request Casual, Sick and Earned leave. The system checks dates, overlapping requests and annual balances. Managers can review requests from their assigned teams; Admin can review all requests.

### Payroll
Admin generates monthly salary slips. The sample calculation uses 80% basic, 20% allowances and a deduction equal to 10% of basic pay. Duplicate employee-month slips are blocked.

### Dashboard and reports
The dashboard summarizes employee counts, department distribution, attendance presence, pending leave, monthly payroll and daily attendance activity.

## 6. Database Design

MongoDB collections: users, employees, departments, attendances, leaves, payrolls and notifications. See `DATABASE_SCHEMA.md` and `ER_DIAGRAM.md` for references and indexes.

## 7. Validation and Error Handling

API routes validate required fields, dates, IDs, numeric values, role permissions and unique records. API errors use appropriate HTTP status codes and JSON messages.

## 8. Running the Application

Follow the setup steps in `README.md`. MongoDB must be running, the backend environment file must be configured, the admin seed must be run, and the frontend and backend applications must be started.

## 9. Limitations and Future Scope

This academic implementation uses Express's in-memory session store, which is not intended for production or multi-instance deployments. Payroll rules are illustrative and are not statutory tax calculations. Future work may include persistent session storage, email notifications, downloadable PDF statements, Excel export, document upload and real-time notifications.

## 10. Conclusion

The project demonstrates a full-stack HR workflow with role-based access, MongoDB persistence, employee and department management, attendance, leave, payroll and dashboard reporting.
