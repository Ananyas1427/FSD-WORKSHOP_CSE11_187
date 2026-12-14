# Database Schema

MongoDB Atlas database name: `hrms` (enforced via `MONGO_URI` and `dbName: "hrms"` in Mongoose connection options, keeping all other databases untouched).

## Collections and relationships

- **users**: account name, email, `scrypt` password hash, role (`Admin` | `Manager` | `Employee`), active state, optional `employee` reference.
- **employees**: unique `employeeCode`, profile (`name`, `email`, `phone`, `designation`), `department` reference, `joiningDate`, `salary` and `status` (`Active` | `Inactive`).
- **departments**: unique `name`, `description` and optional `manager` employee reference.
- **attendances**: `employee` reference, `date` (`YYYY-MM-DD` in IST), `checkIn`, `checkOut`, `hours` and `status`.
- **leaves**: `employee` reference, leave `type` (`Casual` | `Sick` | `Earned`), `from` / `to` dates, `days`, `reason`, `status` (`Pending` | `Approved` | `Rejected`), `reviewedBy` and `reviewedAt`.
- **payrolls**: `employee` reference, `month` (`YYYY-MM`), employee snapshot (`employeeCode`, `employeeName`, `designation`), `basic`, `allowances`, `deductions`, `gross` and `netPay`.
- **notifications**: `recipient` employee reference, `message` and `read` boolean flag.

## Relationships

```text
Department 1 ─── many Employee
Employee   1 ─── 0..1 User
Employee   1 ─── many Attendance
Employee   1 ─── many Leave
Employee   1 ─── many Payroll
Employee   1 ─── many Notification
User       1 ─── many Leave reviews (reviewedBy reference)
```

## Important indexes

- `users.email` unique
- `employees.employeeCode` unique
- `employees.email` unique
- `employees(department, status)` compound index
- `attendances(employee, date)` unique — one daily attendance record per employee
- `payrolls(employee, month)` unique — one monthly salary slip per employee
- `departments.name` unique
- `notifications(recipient, read, createdAt)` compound index
