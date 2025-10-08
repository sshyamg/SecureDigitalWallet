---
description: Repository Information Overview
alwaysApply: true
---

# Repository Information Overview

## Repository Summary
Secure Digital Wallet is a digital identity and document verification system that enables secure, private, and decentralized control over personal data and credentials. It implements self-sovereign identity (SSI) principles, zero-knowledge verification, and tamper-resistant verifications inspired by blockchain technology.

## Repository Structure
- **SecureDigitalWallet/**: Frontend React application for the digital wallet interface
- **backend/**: Express.js backend server handling API requests
- **.cert/**: SSL certificates for secure local development
- **192.168.1.9+2.pem & 192.168.1.9+2-key.pem**: SSL certificates for the frontend

## Projects

### SecureDigitalWallet (Frontend)
**Configuration File**: package.json

#### Language & Runtime
**Language**: JavaScript (React)
**Version**: React 18.3.1
**Build System**: Vite 5.4.11
**Package Manager**: npm

#### Dependencies
**Main Dependencies**:
- React 18.3.1 with React DOM and React Router
- Material UI (@mui/material, @mui/icons-material)
- face-api.js for facial recognition
- crypto-js and jsencrypt for cryptographic operations
- axios for API requests
- react-webcam and react-qr-scanner for camera interactions

**Development Dependencies**:
- Vite with React plugin
- ESLint 9.9.1 with React plugins

#### Build & Installation
```bash
npm install
npm run dev    # Development server with HTTPS
npm run build  # Production build
```

#### Deployment
**Platform**: Firebase Hosting
**Configuration**: firebase.json configures hosting with the dist directory
**Build Output**: dist/ directory contains the compiled application

### Backend (API Server)
**Configuration File**: package.json

#### Language & Runtime
**Language**: JavaScript (Node.js)
**Framework**: Express.js 5.1.0
**Package Manager**: npm

#### Dependencies
**Main Dependencies**:
- Express 5.1.0 for API routing
- Multer 2.0.2 for handling multipart/form-data

#### Server Configuration
**Port**: 3000 (HTTPS)
**Endpoints**: 
- PUT /api/users/update-profile - Updates user profile with form data

#### Build & Installation
```bash
npm install
node server.js  # Starts HTTPS server on port 3000
```

## Integration
The frontend and backend are integrated through a proxy configuration in the Vite development server. API requests from the frontend to `/api/*` endpoints are forwarded to the backend server running on port 3000.

## Security Features
- HTTPS for both frontend and backend using local certificates
- File upload size limits (2MB) on the backend
- Input validation for user data (e.g., Aadhaar number format)
- Cryptographic operations for secure data handling