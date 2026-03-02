# TPI Expiry Monitoring System

Full stack application for managing third-party inspection (TPI) records and monitoring upcoming expiry dates.

## Tech Stack
- Backend: Node.js, Express, MongoDB, Multer, XLSX, node-cron, Twilio
- Frontend: React (Vite), Axios, Tailwind CSS

## Folder Structure

```text
.
|-- backend
|   |-- package.json
|   |-- .env.example
|   `-- src
|       |-- config
|       |   `-- db.js
|       |-- controllers
|       |   |-- dashboardController.js
|       |   |-- expiryController.js
|       |   `-- uploadController.js
|       |-- jobs
|       |   `-- expiryNotifier.js
|       |-- middleware
|       |   `-- errorHandler.js
|       |-- models
|       |   `-- InspectionRecord.js
|       |-- routes
|       |   |-- dashboardRoutes.js
|       |   |-- expiryRoutes.js
|       |   `-- uploadRoutes.js
|       |-- services
|       |   |-- excelParser.js
|       |   `-- whatsappService.js
|       |-- utils
|       |   `-- dateUtils.js
|       `-- server.js
`-- frontend
    |-- package.json
    |-- tailwind.config.js
    |-- postcss.config.js
    |-- vite.config.js
    |-- index.html
    `-- src
        |-- api/client.js
        |-- components
        |   |-- Navbar.jsx
        |   `-- StatCard.jsx
        |-- pages
        |   |-- DashboardPage.jsx
        |   |-- ExpiryListPage.jsx
        |   `-- UploadPage.jsx
        |-- App.jsx
        |-- index.css
        `-- main.jsx
```

## Setup

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

## Required Environment Variables

### backend/.env
- `PORT=5000`
- `MONGODB_URI=mongodb://127.0.0.1:27017/tpi-expiry-monitoring`
- `TWILIO_ACCOUNT_SID=...`
- `TWILIO_AUTH_TOKEN=...`
- `TWILIO_WHATSAPP_FROM=whatsapp:+14155238886`
- `ALERT_WHATSAPP_TO=whatsapp:+91XXXXXXXXXX`
- `CRON_SCHEDULE=0 9 * * *`

## APIs
- `POST /api/upload/excel` (multipart form-data key: `file`)
- `GET /api/dashboard`
- `GET /api/expiry?days=7`

## Notes
- Excel headers must be exactly:
  - `Description of Tools and Tackles`
  - `RC No`
  - `Test Date`
  - `Next Test Date`
  - `Location`
- Cron runs daily and sends WhatsApp alerts for records with next test date in next 7 days.
