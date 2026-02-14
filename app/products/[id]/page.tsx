'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button,
  Grid,
  Rating,
  Chip,
  Divider,
  Card,
  CardContent,
  IconButton,
} from '@mui/material';
import {
  ArrowBack,
  ChevronLeft,
  ChevronRight,
  LocalShipping,
  Inventory,
  AttachMoney,
} from '@mui/icons-material';
import { useProductsStore } from '@/store/productsStore';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { currentProduct, isLoading, error, fetchProductById } = useProductsStore();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchProductById(parseInt(params.id));
  }, [params.id, fetchProductById]);

  const handlePrevImage = () => {
    if (currentProduct) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? currentProduct.images.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (currentProduct) {
      setCurrentImageIndex((prev) =>
        prev === currentProduct.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error || !currentProduct) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error">{error || 'Product not found'}</Alert>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => router.push('/dashboard/products')}
          sx={{ mt: 2 }}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.push('/dashboard/products')}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Grid container spacing={4}>
        {/* Image Carousel */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, position: 'relative' }}>
            <Box
              sx={{
                position: 'relative',
                paddingTop: '100%',
                overflow: 'hidden',
                borderRadius: 1,
              }}
            >
              <img
                src={currentProduct.images[currentImageIndex]}
                alt={currentProduct.title}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
              {currentProduct.images.length > 1 && (
                <>
                  <IconButton
                    onClick={handlePrevImage}
                    sx={{
                      position: 'absolute',
                      left: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255,255,255,0.8)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                    }}
                  >
                    <ChevronLeft />
                  </IconButton>
                  <IconButton
                    onClick={handleNextImage}
                    sx={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255,255,255,0.8)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                    }}
                  >
                    <ChevronRight />
                  </IconButton>
                </>
              )}
            </Box>

            {/* Thumbnail Navigation */}
            {currentProduct.images.length > 1 && (
              <Box sx={{ display: 'flex', gap: 1, mt: 2, overflowX: 'auto' }}>
                {currentProduct.images.map((img, index) => (
                  <Box
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    sx={{
                      width: 80,
                      height: 80,
                      flexShrink: 0,
                      cursor: 'pointer',
                      border: index === currentImageIndex ? 2 : 1,
                      borderColor: index === currentImageIndex ? 'primary.main' : 'grey.300',
                      borderRadius: 1,
                      overflow: 'hidden',
                      '&:hover': { borderColor: 'primary.main' },
                    }}
                  >
                    <img
                      src={img}
                      alt={`${currentProduct.title} ${index + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Box>
            <Chip label={currentProduct.category} sx={{ mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              {currentProduct.title}
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Rating value={currentProduct.rating} precision={0.1} readOnly />
              <Typography variant="body2" color="text.secondary">
                ({currentProduct.rating} stars)
              </Typography>
            </Box>

            <Typography variant="h3" color="primary" gutterBottom>
              ${currentProduct.price}
            </Typography>

            {currentProduct.discountPercentage > 0 && (
              <Chip
                label={`${currentProduct.discountPercentage}% OFF`}
                color="error"
                sx={{ mb: 2 }}
              />
            )}

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1" paragraph color="text.secondary">
              {currentProduct.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Card variant="outlined">
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Inventory color="primary" sx={{ fontSize: 40 }} />
                    <Typography variant="h6">{currentProduct.stock}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      In Stock
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card variant="outlined">
                  <CardContent sx={{ textAlign: 'center' }}>
                    <AttachMoney color="primary" sx={{ fontSize: 40 }} />
                    <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                      {currentProduct.brand}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Brand
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card variant="outlined">
                  <CardContent sx={{ textAlign: 'center' }}>
                    <LocalShipping color="primary" sx={{ fontSize: 40 }} />
                    <Typography variant="h6">Free</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Shipping
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
