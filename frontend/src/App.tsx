import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import FileUpload from './components/FileUpload';
import FileList from './components/FileList';
import { getProfile, logout } from './services/api';
import { User } from './types';

const theme = createTheme();

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const userData = await getProfile();
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setIsLoading(false);
  };

  const handleLoginSuccess = () => {
    checkAuth();
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  const handleFileUploadSuccess = () => {
    // This will trigger a refresh of the file list
    checkAuth();
  };

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              User Profile App
            </Typography>
            {user ? (
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            ) : (
              <Button
                color="inherit"
                onClick={() => setShowRegister(!showRegister)}
              >
                {showRegister ? 'Login' : 'Register'}
              </Button>
            )}
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 4 }}>
          {user ? (
            <>
              <Profile />
              <Box sx={{ mt: 4 }}>
                <FileUpload onUploadSuccess={handleFileUploadSuccess} />
                <FileList />
              </Box>
            </>
          ) : showRegister ? (
            <Register onRegisterSuccess={handleLoginSuccess} />
          ) : (
            <Login onLoginSuccess={handleLoginSuccess} />
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
