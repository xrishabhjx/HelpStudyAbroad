'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Fade,
} from '@mui/material';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setLocalError('');

      if (!username || !password) {
        setLocalError('Please enter both username and password');
        return;
      }

      try {
        await login(username, password);
        router.push('/dashboard');
      } catch (err) {
        setLocalError('Invalid credentials. Try: emilys / emilyspass');
      }
    },
    [username, password, login, router]
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.03) 0%, transparent 70%)',
          borderRadius: '50%',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: '-30%',
          left: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.02) 0%, transparent 70%)',
          borderRadius: '50%',
        },
      }}
    >
      <Container component="main" maxWidth="xs">
        <Fade in timeout={800}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: 'background.paper',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Box sx={{ mb: 4, textAlign: 'center' }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  mb: 3,
                }}
              >
                <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                  H
                </Typography>
              </Box>
              <Typography
                component="h1"
                variant="h4"
                sx={{
                  fontWeight: 700,
                  mb: 0.5,
                  background: 'linear-gradient(135deg, #0A0A0A 0%, #2A2A2A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Welcome back
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Sign in to your admin dashboard
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
              {(localError || error) && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    '& .MuiAlert-icon': {
                      color: 'error.main',
                    },
                  }}
                >
                  {localError || error}
                </Alert>
              )}

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="body2"
                  sx={{ mb: 1, fontWeight: 500, color: 'text.primary' }}
                >
                  Username
                </Typography>
                <TextField
                  required
                  fullWidth
                  id="username"
                  name="username"
                  autoComplete="username"
                  autoFocus
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                  placeholder="Enter your username"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: '48px',
                    },
                  }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="body2"
                  sx={{ mb: 1, fontWeight: 500, color: 'text.primary' }}
                >
                  Password
                </Typography>
                <TextField
                  required
                  fullWidth
                  name="password"
                  type="password"
                  id="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  placeholder="Enter your password"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: '48px',
                    },
                  }}
                />
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={isLoading}
                sx={{
                  height: '48px',
                  background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                  mb: 3,
                  fontSize: '0.938rem',
                  fontWeight: 600,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 100%)',
                  },
                }}
              >
                {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Sign in'}
              </Button>

              <Alert
                severity="info"
                sx={{
                  borderRadius: 2,
                  backgroundColor: '#F0F4FF',
                  border: '1px solid #E0E7FF',
                  '& .MuiAlert-icon': {
                    color: '#6366F1',
                  },
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
                  Demo Credentials
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Username: <strong>emilys</strong> · Password: <strong>emilyspass</strong>
                </Typography>
              </Alert>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
}

