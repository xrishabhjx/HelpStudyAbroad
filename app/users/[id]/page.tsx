'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Avatar,
  Grid,
  Divider,
  Button,
  Card,
  CardContent,
} from '@mui/material';
import {
  ArrowBack,
  Email,
  Phone,
  Cake,
  Work,
  LocationOn,
  Person,
} from '@mui/icons-material';
import { useUsersStore } from '@/store/usersStore';

export default function UserDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { currentUser, isLoading, error, fetchUserById } = useUsersStore();

  useEffect(() => {
    fetchUserById(parseInt(params.id));
  }, [params.id, fetchUserById]);

  if (isLoading) {
    return (
      <Container maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error || !currentUser) {
    return (
      <Container maxWidth="md">
        <Alert severity="error">{error || 'User not found'}</Alert>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => router.push('/dashboard/users')}
          sx={{ mt: 2 }}
        >
          Back to Users
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push('/dashboard/users')}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 3 }}>
          <Avatar
            src={currentUser.image}
            alt={currentUser.firstName}
            sx={{ width: 100, height: 100 }}
          />
          <Box>
            <Typography variant="h4">
              {currentUser.firstName} {currentUser.lastName}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              @{currentUser.firstName.toLowerCase()}{currentUser.lastName.toLowerCase()}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Personal Information
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Email color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2">{currentUser.email}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Phone color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body2">{currentUser.phone}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Cake color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Age
                    </Typography>
                    <Typography variant="body2">{currentUser.age} years old</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Person color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Gender
                    </Typography>
                    <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                      {currentUser.gender}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Professional Details
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Work color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Company
                    </Typography>
                    <Typography variant="body2">{currentUser.company.name}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Work color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Department
                    </Typography>
                    <Typography variant="body2">{currentUser.company.department}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Work color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Title
                    </Typography>
                    <Typography variant="body2">{currentUser.company.title}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Address
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'start', gap: 2, mt: 2 }}>
                  <LocationOn color="action" />
                  <Box>
                    <Typography variant="body2">
                      {currentUser.address.address}
                    </Typography>
                    <Typography variant="body2">
                      {currentUser.address.city}, {currentUser.address.state}{' '}
                      {currentUser.address.postalCode}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
