'use client';
import { useRouter } from 'next/navigation';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Fade,
} from '@mui/material';
import { People, ShoppingCart, TrendingUp, ArrowForward } from '@mui/icons-material';

export default function DashboardPage() {
  const router = useRouter();

  const stats = [
    { label: 'Total Users', value: '208', icon: <People sx={{ fontSize: 32 }} />, color: '#6366F1' },
    { label: 'Products', value: '194', icon: <ShoppingCart sx={{ fontSize: 32 }} />, color: '#10B981' },
    { label: 'Growth', value: '+12%', icon: <TrendingUp sx={{ fontSize: 32 }} />, color: '#F59E0B' },
  ];

  const quickActions = [
    {
      title: 'Users Management',
      description: 'View and manage registered users',
      path: '/dashboard/users',
      gradient: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
    },
    {
      title: 'Products Catalog',
      description: 'Browse product inventory',
      path: '/dashboard/products',
      gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    },
  ];

  return (
    <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
      <Fade in timeout={600}>
        <Box>
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1,
                background: 'linear-gradient(135deg, #0A0A0A 0%, #2A2A2A 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1rem' }}>
              Welcome back! Here's what's happening today
            </Typography>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={6} md={4} key={stat.label}>
                <Fade in timeout={800 + index * 100}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.08)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 2,
                          backgroundColor: `${stat.color}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                          color: stat.color,
                        }}
                      >
                        {stat.icon}
                      </Box>
                      <Typography variant="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                        {stat.label}
                      </Typography>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>

          {/* Quick Actions */}
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={3}>
            {quickActions.map((action, index) => (
              <Grid item xs={12} md={6} key={action.title}>
                <Fade in timeout={1000 + index * 100}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: '1px solid',
                      borderColor: 'divider',
                      overflow: 'hidden',
                      position: 'relative',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.08)',
                        '& .action-button': {
                          transform: 'translateX(4px)',
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '200px',
                        height: '200px',
                        background: action.gradient,
                        opacity: 0.05,
                        borderRadius: '50%',
                        transform: 'translate(40%, -40%)',
                      }}
                    />
                    <CardContent sx={{ p: 4, position: 'relative' }}>
                      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                        {action.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        {action.description}
                      </Typography>
                      <Button
                        className="action-button"
                        variant="text"
                        endIcon={<ArrowForward />}
                        onClick={() => router.push(action.path)}
                        sx={{
                          fontWeight: 600,
                          padding: 0,
                          transition: 'transform 0.2s ease',
                          '&:hover': {
                            backgroundColor: 'transparent',
                          },
                        }}
                      >
                        Go to {action.title.split(' ')[0]}
                      </Button>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Fade>
    </Container>
  );
}

