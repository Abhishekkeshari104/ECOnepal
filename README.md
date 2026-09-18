# Eco Nepal

### Smart Waste Reporting & Collection Platform

Eco Nepal is a web-based solid waste management system designed to make it easier for citizens to report unmanaged waste and for municipal teams to manage and respond to those reports.

The idea is simple:

> **See waste → Report it → Verify it → Collect it → Track the progress**

Citizens can submit a waste report with a photograph and location. Municipal authorities can review and verify the report, assign it to a collection team, and monitor its progress until the waste is collected.

The platform also includes an Eco Points system to encourage citizens to actively participate in keeping their communities clean.

---

## Why Eco Nepal?

Waste collection is not only about having collection vehicles. A large part of the problem is knowing **where waste has been dumped, whether the report is genuine, who should handle it, and whether the issue was actually resolved**.

Eco Nepal brings these steps into one platform.

Instead of relying completely on phone calls, messages, or manually maintained complaint records, the system provides a centralized way to:

- Report unmanaged waste
- Capture the location of a report
- Verify reported incidents
- Assign collection tasks
- Track collection progress
- Maintain collection records
- Reward citizen participation
- Monitor waste-related activity

---

## Main Users

### Citizens

Citizens are the primary reporting users.

They can:

- Create an account
- Sign in using Google
- Report waste using a photograph
- Share their current location
- Select a location on the map
- Add waste category and description
- Track submitted reports
- View report history
- Follow collection status
- Earn Eco Points

### Collection Staff

Collection staff use the platform to manage assigned work.

They can:

- View assigned collection requests
- Check the reported location
- View waste photographs and descriptions
- Open the location on a map
- Update collection status
- Upload collection/proof photographs
- Record collection details
- View completed assignments

### Municipal Authority

The municipal side provides an operational view of the system.

Authorities can:

- Review incoming reports
- Verify or reject reports
- Assign reports to collection staff
- Monitor active collections
- View reports on a map
- Filter reports by status and category
- Monitor collection activity
- Manage users and collectors
- View system statistics
- Manage reward rules

---

## How It Works

```text
Citizen
   │
   │  Waste photo + location
   ▼
Waste Report
   │
   ▼
Municipal Verification
   │
   ├── Rejected
   │
   └── Verified
          │
          ▼
   Collector Assignment
          │
          ▼
       Collection
          │
          ▼
   Proof / Verification
          │
          ▼
       Completed
          │
          ▼
      Eco Points
```

---

## Core Features

### Waste Reporting

A citizen can submit:

- Waste photograph
- Waste category
- Description
- Location
- GPS coordinates
- Address/location details
- Priority or urgency

### Location & Maps

The map is used for:

- Selecting a waste location
- Getting the user's current location
- Viewing reported waste
- Viewing collection targets
- Monitoring operations
- Helping collectors reach assigned locations

The application can use **Leaflet and OpenStreetMap** for map functionality.

---

## Report Tracking

Reports move through a defined workflow:

```text
SUBMITTED
    ↓
UNDER_REVIEW
    ↓
VERIFIED
    ↓
ASSIGNED
    ↓
COLLECTOR_EN_ROUTE
    ↓
COLLECTED
    ↓
VERIFIED_COMPLETED
```

Other possible states include:

```text
REJECTED
CANCELLED
```

Every important status change can record the person responsible and the time of the change.

---

## Eco Points

Citizen participation is encouraged through a points system.

Points can be awarded when a valid report is successfully processed.

The system is designed so that reward rules can be configured rather than being permanently hard-coded into the reporting logic.

A future implementation can connect points with:

- Discounts
- Local vouchers
- Municipal incentives
- Recycling benefits
- Community programs

---

## Architecture

Eco Nepal follows a layered application structure.

```text
┌──────────────────────────────┐
│        Presentation          │
│      Web / User Interface    │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│        Business Logic        │
│     Services / Workflows     │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│        Data Access           │
│        Repositories          │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│          MongoDB             │
└──────────────────────────────┘
```

The backend follows the MVC approach and keeps database access separate from application/business logic.

General request flow:

```text
Route
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
Model / Database
```

---

## Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Bootstrap / responsive UI
- Leaflet
- OpenStreetMap

### Backend

- Node.js
- Express.js
- REST API

### Database

- MongoDB

### Authentication

- Email/password authentication
- Google Sign-In
- JWT/session-based authentication depending on deployment configuration

### Development

- Git
- GitHub
- Visual Studio Code

---

## Project Structure

The exact structure may vary depending on the current implementation, but the backend follows a separation similar to:

```text
server/
└── src/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── repositories/
    ├── routes/
    ├── services/
    ├── utils/
    ├── validators/
    ├── app.js
    └── server.js

client/
└── ...
```

Database queries should remain inside the repository/data-access layer rather than being scattered throughout controllers.

---

## Database Models

Typical entities include:

- `User`
- `WasteReport`
- `CollectorProfile`
- `Assignment`
- `StatusHistory`
- `RewardTransaction`
- `Notification`
- `WasteCategory`
- `SystemSetting`

Relationship overview:

```text
User
 │
 ├── Waste Reports
 ├── Notifications
 └── Reward Transactions

Waste Report
 │
 ├── Location
 ├── Status History
 ├── Assignment
 └── Collection Proof

Collector
 │
 └── Assignments
```

---

## Security

The application should include:

- Password hashing
- Authentication middleware
- Role-based authorization
- Input validation
- File upload validation
- Rate limiting
- Secure HTTP headers
- CORS configuration
- Environment variables for secrets
- Controlled error responses

Sensitive configuration should never be committed to the repository.

Create a local `.env` file and keep only placeholders in `.env.example`.

---

## Environment Variables

Example:

```env
PORT=5000

MONGO_URI=

JWT_SECRET=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=

MAPS_API_KEY=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Use only the variables required by the actual implementation.

Never commit real credentials.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Abhishekkeshari104/ECOnepal.git
cd ECOnepal
```

### 2. Install dependencies

If the project contains separate frontend and backend applications:

```bash
cd server
npm install
```

Then:

```bash
cd ../client
npm install
```

If the current repository uses a different structure, follow the package configuration already present in the project.

### 3. Configure environment variables

Create:

```text
.env
```

and configure the required values.

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

Use the frontend's configured development command, for example:

```bash
npm run dev
```

---

## API Overview

Examples of the main application endpoints:

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

POST   /api/reports
GET    /api/reports
GET    /api/reports/:id
PATCH  /api/reports/:id

POST   /api/reports/:id/verify
POST   /api/reports/:id/assign
POST   /api/reports/:id/status

GET    /api/collectors
GET    /api/collectors/tasks
PATCH  /api/collectors/tasks/:id

GET    /api/rewards
GET    /api/rewards/history

GET    /api/notifications
PATCH  /api/notifications/:id/read

GET    /api/admin/analytics
```

The final endpoint list should match the implementation in the repository.

---

## Project Documentation

Recommended documentation:

```text
docs/
├── architecture.md
├── modules.md
├── database.md
└── workflows.md
```

Recommended diagrams:

- System architecture
- Core module diagram
- Database/ER diagram
- Use case diagram
- Report lifecycle
- Collection workflow

Mermaid diagrams can be used to keep these diagrams easy to maintain.

---

## Current Scope

The main focus of Eco Nepal is digital reporting and collection coordination.

The project covers:

- Web-based waste reporting
- GPS/location-based reports
- Municipal verification
- Collector assignment
- Collection status tracking
- Map-based operations
- Citizen rewards
- Administrative monitoring

Advanced ideas such as IoT sensors, automated AI waste classification, full-scale municipal deployment, and dedicated native mobile applications can be treated as future extensions.

---

## Limitations

### Internet Connectivity

Real-time features require reliable connectivity.

### Location Accuracy

GPS accuracy can vary depending on the user's device and surroundings.

### User Adoption

The usefulness of the platform depends on citizens, collectors, and municipal teams actually using it.

### Prototype Deployment

A prototype is not equivalent to a full municipal deployment. A larger deployment would require additional testing, infrastructure, security review, operational procedures, and coordination with relevant authorities.

---

## Future Improvements

### Mobile Application

A dedicated Android/iOS application could make reporting faster for citizens and field workers.

### IoT Integration

Smart bins could provide:

- Fill-level information
- Collection alerts
- Sensor-based monitoring

### AI-Assisted Classification

Computer vision could eventually help identify:

- Waste category
- Overflowing bins
- Illegal dumping
- Recyclable materials

### Route Optimization

Collection routes could be optimized using:

- Report locations
- Collector availability
- Priority
- Distance
- Vehicle capacity

### Municipal Analytics

Long-term data could help identify:

- Areas with frequent dumping
- Common waste categories
- Collection workload
- Seasonal patterns
- Ward-level reporting trends

---

## Development Approach

Development follows an iterative process:

```text
Requirements
     ↓
Design
     ↓
Implementation
     ↓
Testing
     ↓
Feedback
     ↓
Improvement
```

Features can be developed incrementally instead of attempting to build the entire system at once.

---

## Contributing

Contributions and suggestions are welcome.

Before submitting major changes:

1. Create a branch.
2. Keep changes focused.
3. Test the affected functionality.
4. Follow the existing project structure.
5. Explain significant architectural changes in the pull request.

Example:

```bash
git checkout -b feature/waste-reporting
git add .
git commit -m "Add waste reporting workflow"
git push origin feature/waste-reporting
```

---

## Project Vision

Eco Nepal is built around a straightforward idea:

> **Waste management works better when reporting, verification, collection and communication are connected.**

The goal is to create a practical digital layer between citizens and waste-management teams so that a reported problem has a clear path from:

**Location → Verification → Collection → Resolution**

---

## License

Add the project's chosen license here.

For example:

```text
MIT License
```

if the project is intended to be released under MIT.

---

## Acknowledgements

Built as a technology project focused on improving community participation and digital coordination in solid waste management.

**Eco Nepal — Smart Waste Reporting & Collection Platform**
