# SecureDigitalWallet

A privacy-focused digital identity and document verification web application featuring client-side facial recognition (`face-api.js`), OCR document scanning (`tesseract.js`), QR verification, IndexedDB storage, and a minimal HTTPS Express backend.

## Features

- **Document Scanning (OCR):** Captures and extracts fields from identity documents in the browser using `tesseract.js` (`DocumentScanner.jsx`).
- **Facial Registration & Authentication:** Loads local `face-api.js` models (`ssdMobilenetv1`, `faceLandmark68Net`, `faceRecognitionNet`) from `frontend/public/models/` to perform browser-side face detection and matching (`FaceRegistration.jsx`, `FaceAuthentication.jsx`).
- **QR Verification:** Parses raw JSON, URL-encoded JSON, base64-encoded JSON, or URL query-param QR payloads via `qrParser.js` and generates/verifies QR codes (`QRVerification.jsx`, `qrcode`, `react-qr-scanner`).
- **Client-Side Storage & Encryption:** Stores extracted document records in IndexedDB (`documentDatabase.js`) with field-level AES encryption helpers (`encryption.js` using `crypto-js`).
- **Admin Dashboard:** Protected admin view (`/admin-login`, `/admin`) for reviewing user submissions (`AdminDashboard.jsx`).
- **Light / Dark Mode:** Material UI (`@mui/material`) theme toggle persisted in `localStorage`.

## Repository Layout

```text
SecureDigitalWallet/
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ public/
â”‚   â”‚   â”œâ”€â”€ images/
â”‚   â”‚   â””â”€â”€ models/          # face-api.js model weights & manifests
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/      # Pages, auth, scanner, face auth, QR & admin views
â”‚   â”‚   â”œâ”€â”€ utils/           # IndexedDB, encryption, QR parsing & submission store
â”‚   â”‚   â””â”€â”€ App.jsx          # Route definitions & MUI theme
â”‚   â”œâ”€â”€ firebase.json        # Firebase Hosting config (serves dist/)
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ vite.config.js       # HTTPS dev server & /api proxy to port 3000
â””â”€â”€ backend/
    â”œâ”€â”€ package.json
    â””â”€â”€ server.js            # Minimal Express 5 HTTPS server on port 3000
```

## Frontend Routes

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `HomePage` | Landing page and project overview |
| `/auth` | `AuthPage` | User sign-in / authentication entry |
| `/scan-id` | `DocumentScanner` | ID document scanning and OCR extraction |
| `/face-authentication` | `FaceAuthentication` | Live webcam face authentication |
| `/dashboard` | `Dashboard` | User wallet dashboard |
| `/qr-verification` | `QRVerification` | QR code scanning and verification |
| `/admin-login` | `AdminLogin` | Admin sign-in |
| `/admin` | `AdminDashboard` | Submission review dashboard (protected) |
| `/team` / `/help` | `TeamPage` | Team and project info |

## Tech Stack

- **Frontend:** React `18.3`, Vite `5.4`, React Router `7`, Material UI `5`, `face-api.js`, `tesseract.js`, `crypto-js`, `jsencrypt`, `qrcode`, `react-webcam`, `react-qr-scanner`, `axios`, `framer-motion`, `idb`, `localforage`
- **Backend:** Node.js, Express `5.1`, Multer `2.0` (memory storage, 2 MB upload limit)
- **Hosting Config:** Firebase Hosting (`frontend/firebase.json`)

## Local Setup

### Prerequisites
- Node.js (v18+ recommended) and npm
- Local HTTPS certificates (required because `.pem` files are excluded from git, and webcam APIs require HTTPS on non-localhost origins)

### 1. Generate Local TLS Certificates
The Vite config and Express backend expect the following gitignored certificate files:
- Repo root (for `frontend/vite.config.js`):
  - `192.168.1.9+2.pem`
  - `192.168.1.9+2-key.pem`
- `.cert/` directory at repo root (for `backend/server.js`):
  - `.cert/dev-cert.pem`
  - `.cert/dev-key.pem`

You can generate these locally with [mkcert](https://github.com/FiloSottile/mkcert) or `openssl`, or update the paths in `frontend/vite.config.js` and `backend/server.js` to match your own local certificate filenames.

### 2. Run the Backend (port 3000)
```bash
cd backend
npm install
node server.js
```
Starts the HTTPS API server on `https://localhost:3000`.

### 3. Run the Frontend (port 5173)
```bash
cd frontend
npm install
npm run dev
```
Vite serves the app over HTTPS on port `5173` and proxies `/api/*` requests to `https://localhost:3000`.

### Build for Production
```bash
cd frontend
npm run build
```
Outputs the compiled static site to `frontend/dist/` (configured for Firebase Hosting via `frontend/firebase.json`).

## Backend API

### `PUT /api/users/update-profile`
Accepts `multipart/form-data` (optional `document` file, max **2 MB**):
- `name` â€” non-empty string
- `aadharNumber` â€” 12-digit numeric string
- `currentAadharNumber` â€” 12-digit numeric string
- `document` *(optional)* â€” uploaded file

Returns `200 OK` with `{ "message": "Profile updated successfully" }` or `400`/`500` on validation/server errors.

## Security & Development Notes

- **Demo encryption key:** `frontend/src/utils/encryption.js` currently uses a hardcoded client-side AES key for demonstration. Do **not** use it for real personal dataâ€”replace it with proper key management before any production deployment.
- **Persistence placeholder:** `backend/server.js` validates and logs incoming profile update requests, with datastore persistence left as a `TODO`.
- **Additional docs:** See `frontend/flow-diagram-readme.md` and `frontend/view-diagram.html` for the bundled flow diagram.
