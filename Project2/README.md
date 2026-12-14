# PeopleOS — Human Resource Management System (Project2)

A full-stack MERN Human Resource Management System with role-based access control for Admin, Manager, and Employee users.

## Modules included

- **Role-based authentication**: Server-side Express sessions + `crypto.scrypt` password hashing for Admin, Manager, and Employee roles
- **Dashboard**: Workforce counts, department distribution chart, daily attendance chart, today's presence snapshot, and unread notifications
- **Employee directory**: Complete CRUD, search and department/status filtering, login provisioning modal, and safe deactivation for employees with history
- **Departments**: Create/update departments and assign Manager accounts
- **Attendance**: Daily check-in / check-out, automatic hours calculation, monthly history, and search filtering
- **Leave management**: Casual, Sick, and Earned leave requests, balance tracking, overlap checks, status filtering, and Manager/Admin approvals
- **Payroll & salary slips**: Monthly payroll generation, duplicate protection, and printable pay statements (`Print / Save as PDF`)

## Project structure

```text
Project2/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Attendance.js
│   │   ├── Department.js
│   │   ├── Employee.js
│   │   ├── Leave.js
│   │   ├── Notification.js
│   │   ├── Payroll.js
│   │   └── User.js
│   ├── scripts/
│   │   └── seedAdmin.js
│   ├── utils/
│   │   ├── password.js
│   │   └── validation.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── API_DOCUMENTATION.md
├── DATABASE_SCHEMA.md
├── ER_DIAGRAM.md
├── PROJECT_REPORT.md
└── README.md
```

## Requirements

- Node.js 18 or newer
- MongoDB Atlas cluster (configured to use the dedicated `hrms` database)

## 1. Configure the backend

```bash
cd Project2/backend
npm install
```

Update `Project2/backend/.env` (created from `.env.example`) with your MongoDB Atlas connection string (`MONGO_URI`), session secret, and initial admin credentials:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hrms?retryWrites=true&w=majority
SESSION_SECRET=replace-this-with-a-long-random-secret
ADMIN_NAME=HR Administrator
ADMIN_EMAIL=admin@hrms.local
ADMIN_PASSWORD=ChangeMe123!
FRONTEND_ORIGIN=http://localhost:5173
```

Seed the initial Admin account:

```bash
npm run seed
```

Start the backend server (port `5000`):

```bash
npm run dev
```

Verify health endpoint: `GET http://localhost:5000/api/health`

## 2. Start the frontend

In a second terminal:

```bash
cd Project2/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api` requests to `http://localhost:5000`.

## 3. Production build

```bash
cd Project2/frontend
npm run build
```

The production bundle is generated in `Project2/frontend/dist`.

## Payroll & Leave Rules (Academic Demo)

- **Payroll split**: Basic = 80% of monthly salary, Allowances = 20%, Deductions = 10% of basic, Net Pay = Gross − Deductions.
- **Annual leave allowances**: Casual = 12 days, Sick = 10 days, Earned = 15 days (counted in calendar days; pending requests reserve balance and rejected requests restore it).
