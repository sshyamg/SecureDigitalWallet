# SecureDigiWallet Application Flow Diagram

## Overview

This document provides an explanation of the flow diagram for the SecureDigiWallet application, which is a secure digital wallet system with biometric authentication capabilities.

## Application Architecture

The SecureDigiWallet application follows a modern React-based frontend architecture with an Express.js backend. The application uses HTTPS for secure communication and implements face recognition for biometric authentication.

### Key Components

#### Frontend Components

1. **App.jsx**: The main application container that provides:
   - Theme management (light/dark mode)
   - Authentication context
   - Routing configuration

2. **HomePage**: Landing page for the application

3. **AuthPage**: Handles user authentication

4. **DocumentScanner**: Processes ID documents and extracts:
   - Face image for biometric verification
   - OCR data from the document

5. **FaceAuthentication**: Performs biometric verification by:
   - Capturing live face image
   - Comparing with the face extracted from ID document

6. **Dashboard**: User portal after successful authentication

7. **AdminLogin & AdminDashboard**: Administrative interfaces

8. **QRVerification**: Handles QR code verification

9. **Header**: Navigation component with theme toggle functionality

#### Backend Components

1. **Express.js HTTPS Server**: Secure backend server

2. **API Endpoints**:
   - `/api/users/update-profile`: Updates user profile information

#### Utility Components

1. **loadModels.js**: Handles loading of face-api.js models

2. **documentUtils.js**: Utilities for document processing

3. **submissionStore.js**: Data management utilities

### Authentication Flow

1. User starts at the HomePage
2. User navigates to AuthPage for initial authentication
3. After basic authentication, user is directed to DocumentScanner
4. User scans their ID document, which extracts face and document data
5. User proceeds to FaceAuthentication for biometric verification
6. Upon successful verification, user is granted access to the Dashboard

### Admin Flow

1. Admin users navigate to AdminLogin
2. After authentication, admins access the AdminDashboard
3. Admins can optionally access QRVerification functionality

## Security Features

- HTTPS communication for secure data transfer
- Biometric face verification
- Document scanning and validation
- Protected routes requiring authentication
- Dark/light mode for different viewing conditions

## Technical Implementation

- React with Material-UI for the frontend
- React Router for navigation
- Context API for state management
- face-api.js for face recognition
- Tesseract.js for OCR document processing
- Express.js for the backend API
- HTTPS with SSL certificates for secure communication

## Diagram Legend

- **Solid arrows**: Direct flow between components
- **Dashed arrows**: Conditional or asynchronous flow
- **Blue boxes**: Frontend components
- **Dark blue boxes**: Context providers
- **Light blue boxes**: Backend components