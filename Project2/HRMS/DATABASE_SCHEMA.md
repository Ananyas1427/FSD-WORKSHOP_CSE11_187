# Database Schema

MongoDB database name is selected by `MONGO_URI`.

## Collections and relationships

- **users**: account name, email, password hash, role, active state, optional employee reference.
- **employees**: employee code, profile, department reference, joining date, salary and status.
- **departments**: department name, description and optional manager employee reference.
- **attendances**: employee reference, date, check-in/out, hours and status.
- **leaves**: employee reference, leave type, date range, duration, reason, status and reviewer.
- **payrolls**: employee reference, pay month, employee snapshot, earnings, deductions and net pay.
- **notifications**: employee recipient, message and read state.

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
- `attendances(employee, date)` unique — one daily attendance record per employee
- `payrolls(employee, month)` unique — one monthly salary slip per employee
- Department name unique
