# PeopleOS — Human Resource Management System

A full-stack MERN Human Resource Management System with role-based workspaces for Admin, Manager, and Employee users.

## Modules included

- **Role-based workspace**: Admin, Manager, and Employee authentication via server-side sessions (`express-session`) and `crypto.scrypt` password hashing
- **Employee directory**: Create, update, search, filter by department/status, provision Employee/Manager logins, and safely deactivate employees with historical records
- **Departments**: Create/update departments and assign active Manager leads
- **Attendance**: Daily check-in, check-out, automatic hours calculation, duplicate check-in protection, and monthly history
- **Leave management**: Casual (12), Sick (10), and Earned (15) leave requests, balance tracking, overlap checks, and Manager/Admin approvals
- **Payroll & salary slips**: Monthly salary generation (80% basic, 20% allowances, 10% of basic deduction), duplicate prevention, and printable pay statements
- **Dashboard & notifications**: Workforce counts, department distribution chart, daily attendance snapshot/chart, and unread employee notifications

## Project structure

```text
HRMS/
├── Backend/
│   ├── config/
│   │   └── db.js          # MongoDB connection & SRV DNS configuration
│   ├── middleware/
│   │   └── auth.js        # Session & role-based authorization middleware
│   ├── models/            # Mongoose schemas (User, Employee, Department, Attendance, Leave, Payroll, Notification)
│   ├── scripts/
│   │   └── seedAdmin.js   # Idempotent initial Admin account seeder
│   ├── utils/             # scrypt password helpers & input validators
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js          # Express API entry point (port 5000)
├── Frontend/
│   ├── src/
│   │   ├── api.js         # Axios client (/api, withCredentials: true) & formatters
│   │   ├── App.jsx        # Router, pages, modals, and role-aware views
│   │   ├── main.jsx
│   │   └── styles.css     # Responsive & print-friendly styling
│   ├── index.html
│   ├── package.json
│   └── vite.config.js     # Vite dev server (port 5173) + /api proxy
├── API_DOCUMENTATION.md
├── DATABASE_SCHEMA.md
├── ER_DIAGRAM.md
├── PROJECT_REPORT.md
└── README.md
```

## Requirements

- Node.js 18+ (tested with Node.js v24.15.0)
- MongoDB Atlas cluster (or local MongoDB Community Server)
- Current machine IP added to **MongoDB Atlas → Security → Network Access**

## 1. Configure and start the backend

```bash
cd HRMS/Backend
npm install
```

Copy `HRMS/Backend/.env.example` to `HRMS/Backend/.env` and fill in your MongoDB Atlas `mongodb+srv://` URI, session secret, and initial admin credentials:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hrms?retryWrites=true&w=majority
SESSION_SECRET=replace-this-with-a-long-random-secret
ADMIN_NAME=HR Administrator
ADMIN_EMAIL=admin@hrms.local
ADMIN_PASSWORD=ChangeMe123!
FRONTEND_ORIGIN=http://localhost:5173
DNS_SERVERS=8.8.8.8,8.8.4.4
```

> **Note on `DNS_SERVERS` (`8.8.8.8,8.8.4.4`)**: MongoDB Atlas `mongodb+srv://` connection strings require DNS `SRV` record lookups (`_mongodb._tcp.<cluster>`). Many local ISP/home routers refuse `SRV` queries with `querySrv ECONNREFUSED`. `Backend/config/db.js` configures Node's DNS resolver to use `DNS_SERVERS` (defaulting to Google Public DNS `8.8.8.8`, `8.8.4.4`) before connecting. Set `DNS_SERVERS=system` in `.env` if you want to use the OS default DNS resolver instead.

Seed the initial administrator (creates the account only if `ADMIN_EMAIL` does not already exist):

```bash
npm run seed
```

Start the backend server:

```bash
npm start
```

Verify the health endpoint at `http://localhost:5000/api/health` (`{ "status": "ok", "database": "connected" }`).

## 2. Install and start the frontend

In a second terminal:

```bash
cd HRMS/Frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite automatically proxies `/api` requests to `http://localhost:5000`.

## 3. Production build

```bash
cd HRMS/Frontend
npm run build
```

The production static bundle is generated in `HRMS/Frontend/dist`.

## Important notes

- Never commit `.env` or real database credentials to Git (`.env` and `node_modules/` are excluded via `.gitignore`).
- If your password contains special characters (`@`, `:`, `/`, `?`, `#`, `[`, `]`), URL-encode them in `MONGO_URI`.
- Express's default in-memory session store and sample leave/payroll rules are intended for academic/local demonstration.
