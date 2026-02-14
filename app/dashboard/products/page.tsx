'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Box,
  CircularProgress,
  Alert,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Pagination,
  Button,
  Rating,
  Chip,
  Paper,
} from '@mui/material';
import { Visibility as VisibilityIcon } from '@mui/icons-material';
import { useProductsStore } from '@/store/productsStore';

// Memoized product card component
const ProductCard = React.memo(({ product, onView }: { product: any; onView: (id: number) => void }) => (
  <Card
    elevation={0}
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.08)',
      },
    }}
  >
    <Box sx={{ position: 'relative', paddingTop: '100%', overflow: 'hidden', backgroundColor: '#FAFAFA' }}>
      <CardMedia
        component="img"
        image={product.thumbnail}
        alt={product.title}
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {product.discountPercentage > 0 && (
        <Chip
          label={`-${Math.round(product.discountPercentage)}%`}
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            backgroundColor: '#EF4444',
            color: 'white',
            fontWeight: 600,
          }}
        />
      )}
    </Box>
    <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
      <Chip
        label={product.category}
        size="small"
        sx={{
          mb: 1.5,
          fontSize: '0.75rem',
          height: 24,
          backgroundColor: '#F0F4FF',
          color: '#6366F1',
          fontWeight: 500,
        }}
      />
      <Typography
        variant="h6"
        gutterBottom
        sx={{
          fontSize: '1rem',
          fontWeight: 600,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          minHeight: '3em',
          mb: 1,
        }}
      >
        {product.title}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <Rating value={product.rating} precision={0.1} size="small" readOnly />
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
          {product.rating}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
          ${product.price}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {product.stock} in stock
        </Typography>
      </Box>
    </CardContent>
    <CardActions sx={{ p: 2.5, pt: 0 }}>
      <Button
        size="medium"
        onClick={() => onView(product.id)}
        fullWidth
        variant="outlined"
        sx={{
          borderColor: 'divider',
          color: 'text.primary',
          fontWeight: 500,
          '&:hover': {
            borderColor: 'primary.main',
            backgroundColor: 'rgba(99, 102, 241, 0.04)',
          },
        }}
      >
        View Details
      </Button>
    </CardActions>
  </Card>
));

ProductCard.displayName = 'ProductCard';

export default function ProductsPage() {
  const router = useRouter();
  const { products, total, isLoading, error, categories, fetchProducts, fetchCategories } = useProductsStore();
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(12);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch products
  useEffect(() => {
    const skip = (page - 1) * rowsPerPage;
    fetchProducts(
      rowsPerPage,
      skip,
      debouncedSearch,
      category === 'all' ? undefined : category
    );
  }, [page, rowsPerPage, debouncedSearch, category, fetchProducts]);

  const handleChangePage = useCallback((event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  }, []);

  const handleViewProduct = useCallback((id: number) => {
    router.push(`/products/${id}`);
  }, [router]);

  const totalPages = Math.ceil(total / rowsPerPage);

  return (
    <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
      <Box sx={{ mb: 4 }}>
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
          Products
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse and search product catalog
        </Typography>
      </Box>

      <Paper elevation={0} sx={{ p: 3, mb: 4, border: '1px solid', borderColor: 'divider' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              variant="outlined"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by title, brand, or description..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#FAFAFA',
                },
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <Select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                displayEmpty
                sx={{
                  backgroundColor: '#FAFAFA',
                }}
              >
                <MenuItem value="all">All Categories</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat} sx={{ textTransform: 'capitalize' }}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : products.length === 0 ? (
        <Paper sx={{ p: 10, textAlign: 'center' }}>
          <Typography color="text.secondary">No products found</Typography>
        </Paper>
      ) : (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <ProductCard product={product} onView={handleViewProduct} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handleChangePage}
              color="primary"
              size="large"
            />
          </Box>
        </>
      )}
    </Container>
  );
}
