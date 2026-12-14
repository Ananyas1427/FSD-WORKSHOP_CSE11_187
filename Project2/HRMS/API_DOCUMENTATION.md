# API Documentation

Base URL: `/api`

All protected endpoints require the session cookie created by `POST /auth/login`. The frontend Axios client sends credentials automatically.

## Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/login` | Public | Sign in |
| POST | `/auth/logout` | Signed in | End session |
| GET | `/auth/me` | Signed in | Current account |
| POST | `/auth/register` | Admin | Create employee/manager login |

Login body: `{ "email": "admin@hrms.local", "password": "..." }`

## Employees

| Method | Endpoint | Access |
|---|---|---|
| GET | `/employees` | All roles, scoped by role |
| GET | `/employees/:id` | Own/team/admin scope |
| POST | `/employees` | Admin |
| PUT | `/employees/:id` | Admin |
| DELETE | `/employees/:id` | Admin |

GET supports `search`, `department`, and `status` query parameters.

## Departments

| Method | Endpoint | Access |
|---|---|---|
| GET | `/departments` | All roles, scoped by role |
| POST | `/departments` | Admin |
| PUT | `/departments/:id` | Admin |
| GET | `/departments/managers/list` | Admin |

## Attendance

| Method | Endpoint | Access |
|---|---|---|
| GET | `/attendance?month=YYYY-MM` | Own/team/admin scope |
| POST | `/attendance/checkin` | Employee/Manager; Admin may supply employee ID |
| POST | `/attendance/checkout` | Employee/Manager; Admin may supply employee ID |

## Leave

| Method | Endpoint | Access |
|---|---|---|
| GET | `/leaves` | Own/team/admin scope |
| POST | `/leaves` | Employee/Manager |
| PUT | `/leaves/:id/status` | Manager team / Admin |

Status body: `{ "status": "Approved" }` or `{ "status": "Rejected" }`.

## Payroll

| Method | Endpoint | Access |
|---|---|---|
| GET | `/payroll` | Own records / Admin all |
| POST | `/payroll` | Admin |

Generation body: `{ "employee": "<employee Mongo ID>", "month": "YYYY-MM" }`.

## Notifications

| Method | Endpoint | Access |
|---|---|---|
| GET | `/notifications` | Current employee |
| PUT | `/notifications/:id/read` | Notification recipient |

## Dashboard

| Method | Endpoint | Access |
|---|---|---|
| GET | `/dashboard` | All roles, scoped data |

## Health

| Method | Endpoint | Access |
|---|---|---|
| GET | `/health` | Public |
