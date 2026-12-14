# HRMS Entity Relationship Diagram

```mermaid
erDiagram
  USER }o--o| EMPLOYEE : "account for"
  DEPARTMENT ||--o{ EMPLOYEE : "contains"
  EMPLOYEE ||--o{ ATTENDANCE : "records"
  EMPLOYEE ||--o{ LEAVE : "requests"
  EMPLOYEE ||--o{ PAYROLL : "receives"
  EMPLOYEE ||--o{ NOTIFICATION : "receives"
  EMPLOYEE o|--o{ DEPARTMENT : "manages"
  USER ||--o{ LEAVE : "reviews"

  USER {
    ObjectId _id PK
    string name
    string email UK
    string passwordHash
    string role
    ObjectId employee FK
    boolean active
  }
  EMPLOYEE {
    ObjectId _id PK
    string employeeCode UK
    string name
    string email UK
    string phone
    string designation
    ObjectId department FK
    date joiningDate
    number salary
    string status
  }
  DEPARTMENT {
    ObjectId _id PK
    string name UK
    string description
    ObjectId manager FK
  }
  ATTENDANCE {
    ObjectId _id PK
    ObjectId employee FK
    string date
    date checkIn
    date checkOut
    number hours
    string status
  }
  LEAVE {
    ObjectId _id PK
    ObjectId employee FK
    string type
    string from
    string to
    number days
    string reason
    string status
    ObjectId reviewedBy FK
  }
  PAYROLL {
    ObjectId _id PK
    ObjectId employee FK
    string month
    string employeeCode
    string employeeName
    string designation
    number basic
    number allowances
    number deductions
    number gross
    number netPay
  }
  NOTIFICATION {
    ObjectId _id PK
    ObjectId recipient FK
    string message
    boolean read
  }
```

The diagram represents the references used by the Mongoose models in `backend/models/`. One attendance record per employee per date and one payroll record per employee per month are enforced with compound unique indexes.
