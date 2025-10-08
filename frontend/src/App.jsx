import React, { useState, useEffect, lazy, Suspense } from "react";
import { Container, Box, CircularProgress, Typography, Alert, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, useNavigate, Navigate } from "react-router-dom";
import { loadModels, AuthContext } from "./components";

// Lazy load components with organized imports
const {
  DocumentScanner,
  FaceAuthentication,
  AuthenticatedProfile,
  Header,
  TeamPage,
  HomePage,
  AuthPage,
  Dashboard,
  QRVerification,
  AdminDashboard,
  AdminLogin
} = {
  DocumentScanner: lazy(() => import("./components/DocumentScanner")),
  FaceAuthentication: lazy(() => import("./components/FaceAuthentication")),
  AuthenticatedProfile: lazy(() => import("./components/AuthenticatedProfile")),
  Header: lazy(() => import("./components/Header")),
  TeamPage: lazy(() => import("./components/TeamPage")),
  HomePage: lazy(() => import("./components/HomePage")),
  AuthPage: lazy(() => import("./components/AuthPage")),
  Dashboard: lazy(() => import("./components/Dashboard")),
  QRVerification: lazy(() => import("./components/QRVerification")),
  AdminDashboard: lazy(() => import("./components/AdminDashboard")),
  AdminLogin: lazy(() => import("./components/AdminLogin"))
};

/**
 * ProtectedRoute component - Guards routes that require authentication
 * Redirects to auth page if user is not authenticated
 */
const ProtectedRoute = ({ children, isAuthenticated }) => {
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/auth", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated ? children : null;
};

function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
  
  // Create theme based on dark mode preference
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#6366f1',
      },
      secondary: {
        main: '#8b5cf6',
      },
      background: {
        default: darkMode ? '#0f172a' : '#f8fafc',
        paper: darkMode ? '#1e293b' : '#ffffff',
      },
      text: {
        primary: darkMode ? '#f8fafc' : '#1e293b',
        secondary: darkMode ? '#cbd5e1' : '#64748b',
      },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      button: {
        textTransform: 'none',
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            padding: '8px 16px',
            boxShadow: 'none',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: '16px',
            boxShadow: darkMode 
              ? '0 4px 20px rgba(0, 0, 0, 0.25)' 
              : '0 4px 20px rgba(0, 0, 0, 0.05)',
          },
        },
      },
    },
  });

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [authenticationResult, setAuthenticationResult] = useState(null);

  // Face Recognition & Document Data States
  const [scannedIdFaceDescriptor, setScannedIdFaceDescriptor] = useState(null);
  const [scannedIdFaceImage, setScannedIdFaceImage] = useState(null);
  const [extractedDocumentData, setExtractedDocumentData] = useState(null);

  // Model Loading States
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loadingError, setLoadingError] = useState(null);
  const [hashVerificationError, setHashVerificationError] = useState(null);

  const navigate = useNavigate();
  
  // Toggle dark mode function
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
  };

  // Auth Context Functions
  const handleLogin = (username) => {
    setIsAuthenticated(true);
    setCurrentUser({ username });
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('currentUser', JSON.stringify({ username }));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setAuthenticatedUser(null); // Clear authenticated user
    setAuthenticationResult(null); // Clear authentication result
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    // Clear sensitive data
    setScannedIdFaceDescriptor(null);
    setScannedIdFaceImage(null);
    setExtractedDocumentData(null);
    navigate('/');
  };

  // Initial Load
  useEffect(() => {
    // Check local storage for persistent authentication
    const storedAuth = localStorage.getItem('isAuthenticated');
    const storedUser = localStorage.getItem('currentUser');
    if (storedAuth === 'true' && storedUser) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(storedUser));
    }

    // Load Face API models
    loadModels(setModelsLoaded, setLoadingError, setHashVerificationError);
  }, []);

  // Handler for when face is scanned from document
  const handleFaceScannedFromDocument = (descriptor, image, ocrData) => {
    setScannedIdFaceDescriptor(descriptor);
    setScannedIdFaceImage(image);
    setExtractedDocumentData(ocrData);
    navigate("/face-authentication");
  };

  // Handler for successful live face authentication
  const handleAuthenticated = (user, result) => {
    if (user && result) {
      setAuthenticatedUser(user); // Now this setter exists
      setAuthenticationResult(result); // Now this setter exists
      navigate("/dashboard");
    }
  };

  // Helper to check admin auth
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  // Loading and Error States
  if (loadingError || hashVerificationError) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {loadingError || hashVerificationError}
          </Alert>
          <Typography variant="body1" sx={{ mt: 1, textAlign: 'center' }}>
            There was an issue loading the necessary models. Please ensure your network is stable and try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!modelsLoaded) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px' }}>
          <CircularProgress />
          <Typography variant="h6" sx={{ mt: 2 }}>
            Loading Face Recognition Models...
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary', textAlign: 'center' }}>
            This might take a moment depending on your connection.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
        <AuthContext.Provider value={{ 
          isAuthenticated, 
          currentUser, 
          login: handleLogin, 
          logout: handleLogout,
          darkMode,
          toggleDarkMode
        }}>
          <Container maxWidth="lg">
            <Box sx={{ my: 4 }}>
              <Suspense fallback={<CircularProgress sx={{ display: 'block', margin: 'auto', mt: 5 }} />}>
                <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/auth" element={<AuthPage />} />

                {/* Protected Routes */}
                <Route
                  path="/scan-id"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <DocumentScanner
                        onFaceScanned={handleFaceScannedFromDocument}
                        modelsLoaded={modelsLoaded}
                        loadingError={loadingError}
                        hashVerificationError={hashVerificationError}
                      />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/face-authentication"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <FaceAuthentication
                        onAuthenticated={handleAuthenticated}
                        scannedIdFaceDescriptor={scannedIdFaceDescriptor}
                        scannedIdFaceImage={scannedIdFaceImage}
                        extractedDocumentData={extractedDocumentData}
                        modelsLoaded={modelsLoaded}
                        loadingError={loadingError}
                        hashVerificationError={hashVerificationError}
                      />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />

                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin-login" replace />} />

                <Route path="/team" element={<TeamPage />} />
                <Route path="/TeamPage" element={<Navigate to="/team" replace />} />

                <Route path="/qr-verification" element={<QRVerification />} />
                <Route path="/help" element={<TeamPage />} />

                <Route path="*" element={
                  <Typography variant="h4" sx={{ textAlign: 'center', mt: 10 }}>
                    404 - Page Not Found
                  </Typography>
                } />
              </Routes>
            </Suspense>
          </Box>
        </Container>
      </AuthContext.Provider>
      </Box>
    </ThemeProvider>
  );
}

// Wrapper for BrowserRouter
export default function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}