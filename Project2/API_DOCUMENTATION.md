# API Documentation

Base URL: `/api` (proxied in development from `http://localhost:5173/api` to `http://localhost:5000/api`)

All protected endpoints require the HTTP-only session cookie (`hrms.sid`) created by `POST /api/auth/login`. The frontend Axios client sends credentials automatically (`withCredentials: true`).

## Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Sign in and start session |
| POST | `/api/auth/logout` | Signed in | End session |
| GET | `/api/auth/me` | Signed in | Current authenticated account |
| POST | `/api/auth/register` | Admin | Create Employee or Manager login |

Login body: `{ "email": "admin@hrms.local", "password": "..." }`
Register body: `{ "employeeId": "<employee Mongo ID>", "role": "Employee" | "Manager", "password": "<min 8 chars>" }`

## Employees

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/employees` | All roles, scoped by role |
| GET | `/api/employees/:id` | Own/team/admin scope |
| POST | `/api/employees` | Admin |
| PUT | `/api/employees/:id` | Admin |
| DELETE | `/api/employees/:id` | Admin (marks Inactive if linked to historical records) |

`GET /api/employees` supports `search`, `department`, and `status` query parameters. Salary is visible to `Admin`, and to `Employee` for their own record.

## Departments

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/departments` | All roles, scoped by role |
| POST | `/api/departments` | Admin |
| PUT | `/api/departments/:id` | Admin |
| GET | `/api/departments/managers/list` | Admin |

## Attendance

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/attendance?month=YYYY-MM` | Own/team/admin scope |
| POST | `/api/attendance/checkin` | Employee/Manager; Admin may supply `employee` ID |
| POST | `/api/attendance/checkout` | Employee/Manager; Admin may supply `employee` ID |

## Leave

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/leaves` | Own/team/admin scope (includes annual balance) |
| POST | `/api/leaves` | Employee/Manager |
| PUT | `/api/leaves/:id/status` | Manager (team only, not own) / Admin |

Status body: `{ "status": "Approved" }` or `{ "status": "Rejected" }`.

## Payroll

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/payroll` | Own records / Admin all |
| POST | `/api/payroll` | Admin |

Generation body: `{ "employee": "<employee Mongo ID>", "month": "YYYY-MM" }`.

## Notifications

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/notifications` | Current employee (unread notifications) |
| PUT | `/api/notifications/:id/read` | Notification recipient |

## Dashboard

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/dashboard` | All roles, scoped summary & chart data |

## Health

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public (`{ status, database, dbName }`) |
