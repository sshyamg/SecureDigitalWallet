import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "./AuthContext";

// Material UI components
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Breadcrumbs,
  ListItemIcon,
  Tooltip,
  Badge,
  Container,
  SwipeableDrawer,
} from "@mui/material";

// Material UI icons
import {
  Menu as MenuIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
  Home as HomeIcon,
  Dashboard as DashboardIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
  PersonAdd as PersonAddIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Help as HelpIcon,
  NavigateNext as NavigateNextIcon,
} from "@mui/icons-material";

// Import keyframes for animations
import { keyframes } from "@emotion/react";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Header = ({ darkMode, toggleDarkMode }) => {
  const { isAuthenticated, currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    // Update breadcrumb path when location changes
    setCurrentPath(location.pathname);
  }, [location]);

  const modernColors = {
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#06b6d4",
    dark: "#0f172a",
    light: "#f8fafc",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    glassBackground: darkMode ? "rgba(15, 23, 42, 0.95)" : "rgba(255, 255, 255, 0.95)",
    textPrimary: darkMode ? "#f8fafc" : "#1e293b",
    textSecondary: darkMode ? "#cbd5e1" : "#64748b",
  };

  const handleUserMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleUserMenuClose();
    navigate('/');
  };

  const handleMobileDrawerToggle = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  // Using the toggleDarkMode prop passed from App.jsx

  // Get path name for breadcrumbs
  const getBreadcrumbName = (path) => {
    switch(path) {
      case '/': return 'Home';
      case '/auth': return 'Authentication';
      case '/dashboard': return 'Dashboard';
      case '/face-authentication': return 'Face Authentication';
      case '/profile': return 'Profile';
      case '/admin': return 'Admin';
      case '/admin-login': return 'Admin Login';
      case '/qr-verification': return 'QR Verification';
      case '/team': return 'Team';
      default: return path.replace('/', '').split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
  };

  const navigationItems = [
    { label: "Home", path: "/", icon: <HomeIcon /> },
    { label: "New User", path: "/auth", icon: <PersonAddIcon /> },
    ...(isAuthenticated ? [
      { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
    ] : []),
    { label: darkMode ? "Light Mode" : "Dark Mode", 
      action: toggleDarkMode, 
      icon: darkMode ? <LightModeIcon /> : <DarkModeIcon /> },
  ];

  const mobileDrawerContent = (
    <Box sx={{ 
      width: 280, 
      pt: 2,
      height: '100%',
      backgroundColor: darkMode ? modernColors.dark : modernColors.light,
      color: modernColors.textPrimary
    }}>
      <List>
        {navigationItems.map((item) => (
          <ListItem 
            button 
            key={item.label} 
            component={item.action ? 'div' : Link} 
            to={item.action ? undefined : item.path}
            onClick={item.action || (() => setMobileDrawerOpen(false))}
            sx={{
              borderRadius: '12px',
              mx: 1,
              my: 0.5,
              display: 'flex',
              alignItems: 'center',
              '&:hover': {
                backgroundColor: darkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
              }
            }}
          >
            <Box sx={{ mr: 2, color: modernColors.primary }}>
              {item.icon}
            </Box>
            <ListItemText 
              primary={item.label} 
              sx={{ 
                '& .MuiListItemText-primary': {
                  fontWeight: 600,
                  color: modernColors.textPrimary
                }
              }}
            />
          </ListItem>
        ))}
        
        {/* Admin section in mobile drawer */}
        <ListItem 
          button 
          component={Link}
          to="/admin-login"
          onClick={() => setMobileDrawerOpen(false)}
          sx={{
            borderRadius: '12px',
            mx: 1,
            my: 0.5,
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            '&:hover': {
              backgroundColor: 'rgba(99, 102, 241, 0.2)',
            }
          }}
        >
          <Box sx={{ mr: 2, color: modernColors.primary }}>
            <AdminPanelSettingsIcon />
          </Box>
          <ListItemText 
            primary="Admin" 
            sx={{ 
              '& .MuiListItemText-primary': {
                fontWeight: 600,
                color: modernColors.primary
              }
            }}
          />
        </ListItem>
        
        {/* Authentication section in mobile drawer */}
        {isAuthenticated && (
          <>
            <Box sx={{ mx: 2, my: 2, p: 2, backgroundColor: modernColors.light, borderRadius: '12px' }}>
              <Typography variant="body2" sx={{ color: modernColors.textSecondary, mb: 1 }}>
                Signed in as
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, color: modernColors.textPrimary }}>
                {currentUser?.username}
              </Typography>
            </Box>
            <ListItem 
              button 
              onClick={handleLogout}
              sx={{
                borderRadius: '12px',
                mx: 1,
                my: 0.5,
                '&:hover': {
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                }
              }}
            >
              <Box sx={{ mr: 2, color: '#ef4444' }}>
                <LogoutIcon />
              </Box>
              <ListItemText 
                primary="Logout" 
                sx={{ 
                  '& .MuiListItemText-primary': {
                    fontWeight: 600,
                    color: '#ef4444'
                  }
                }}
              />
            </ListItem>
          </>
        )}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{ 
          background: modernColors.glassBackground,
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar>
            {isMobile && (
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={handleMobileDrawerToggle}
                sx={{ mr: 1, color: modernColors.textPrimary }}
              >
                <MenuIcon />
              </IconButton>
            )}
            
            {/* Logo and Title */}
            <Box
              component={Link}
              to="/"
              sx={{
                flexGrow: isMobile ? 1 : 0,
                display: "flex",
                alignItems: "center",
                gap: 2,
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  background: modernColors.gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '1rem', sm: '1.25rem' },
                }}
              >
                SecureDigiWallet
              </Typography>
            </Box>
            
            {/* Breadcrumbs for better navigation */}
            {!isSmallScreen && currentPath !== '/' && (
              <Breadcrumbs 
                separator={<NavigateNextIcon fontSize="small" />} 
                aria-label="breadcrumb"
                sx={{ 
                  ml: 2, 
                  display: { xs: 'none', sm: 'flex' },
                  color: modernColors.textSecondary
                }}
              >
                <Link to="/" style={{ 
                  textDecoration: 'none', 
                  color: modernColors.textSecondary,
                  fontSize: '0.875rem'
                }}>
                  Home
                </Link>
                <Typography color={modernColors.textPrimary} fontSize="0.875rem">
                  {getBreadcrumbName(currentPath)}
                </Typography>
              </Breadcrumbs>
            )}

          {/* Desktop Navigation */}
          <Box sx={{ 
            display: { xs: "none", md: "flex" }, 
            alignItems: 'center', 
            gap: 3,
            mr: 2
          }}>
            {navigationItems.map((item) => (
              <Button
                key={item.label}
                component={item.action ? 'button' : Link}
                to={item.action ? undefined : item.path}
                onClick={item.action || undefined}
                startIcon={item.icon}
                sx={{
                  color: modernColors.textPrimary,
                  fontWeight: 600,
                  textTransform: "none",
                  px: 3,
                  py: 1.5,
                  borderRadius: '12px',
                  position: 'relative',
                  fontSize: '1rem',
                  minWidth: 'auto',
                  '&:hover': {
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    transform: 'translateY(-1px)',
                  },
                  '&::after': {
                    content: '""',
                    display: 'block',
                    position: 'absolute',
                    left: 12,
                    right: 12,
                    bottom: 6,
                    height: 3,
                    borderRadius: 2,
                    background: modernColors.primary,
                    opacity: 0,
                    transform: 'scaleX(0)',
                    transition: 'all 0.25s',
                  },
                  '&:hover::after': {
                    opacity: 1,
                    transform: 'scaleX(1)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              component={Link}
              to="/admin-login"
              startIcon={<AdminPanelSettingsIcon />}
              sx={{
                color: modernColors.primary,
                fontWeight: 600,
                textTransform: "none",
                px: 3,
                py: 1.5,
                borderRadius: '12px',
                fontSize: '1rem',
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s ease',
              }}
            >
              Admin
            </Button>

            {/* Authentication Button/Menu */}
            {isAuthenticated ? (
              <>
                <Button
                  onClick={handleUserMenuClick}
                  startIcon={
                    <Avatar sx={{ 
                      width: 36, 
                      height: 36, 
                      background: modernColors.gradient,
                      fontSize: '16px',
                      fontWeight: 600
                    }}>
                      {currentUser?.username?.charAt(0)?.toUpperCase() || 'U'}
                    </Avatar>
                  }
                  sx={{
                    color: modernColors.textPrimary,
                    fontWeight: 600,
                    textTransform: "none",
                    px: 3,
                    py: 1.5,
                    borderRadius: '12px',
                    ml: 3,
                    fontSize: '1rem',
                    background: 'rgba(99, 102, 241, 0.05)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    '&:hover': {
                      backgroundColor: 'rgba(99, 102, 241, 0.1)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  Hello, {currentUser?.username}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleUserMenuClose}
                  PaperProps={{
                    sx: {
                      mt: 1,
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                      border: `1px solid rgba(99, 102, 241, 0.1)`,
                      minWidth: 200,
                    }
                  }}
                >
                  <MenuItem 
                    onClick={handleLogout}
                    sx={{
                      py: 1.5,
                      '&:hover': {
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                      }
                    }}
                  >
                    <LogoutIcon sx={{ mr: 2, color: '#ef4444' }} />
                    <Typography sx={{ color: '#ef4444', fontWeight: 600 }}>
                      Logout
                    </Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : null}
          </Box>

          {/* Mobile Menu Icon */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton 
              edge="end" 
              onClick={handleMobileDrawerToggle}
              sx={{
                color: modernColors.textPrimary,
                '&:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.1)',
                }
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <SwipeableDrawer
        anchor="right"
        open={mobileDrawerOpen}
        onClose={handleMobileDrawerToggle}
        onOpen={handleMobileDrawerToggle}
        PaperProps={{
          sx: {
            backgroundColor: modernColors.glassBackground,
            backdropFilter: 'blur(20px)',
          }
        }}
      >
        {mobileDrawerContent}
      </SwipeableDrawer>
    </>
  );
};

export default Header;