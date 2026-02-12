import { useState, useMemo } from 'react';
import { ThemeProvider, CssBaseline, Box, Container, Grid, Typography, Chip, Fade } from '@mui/material';
import darkTheme, { lightTheme } from './theme/theme';
import { CompanyProvider } from './context/CompanyContext';
import useCompanies from './hooks/useCompanies';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import SearchBar from './components/Filters/SearchBar';
import FilterPanel from './components/Filters/FilterPanel';
import SortControl from './components/Filters/SortControl';
import ViewToggle from './components/ViewToggle';
import CompanyCard from './components/Company/CompanyCard';
import CompanyTable from './components/Company/CompanyTable';
import Loader from './components/Common/Loader';
import ErrorState from './components/Common/ErrorState';
import EmptyState from './components/Common/EmptyState';
import Pagination from './components/Common/Pagination';
import './App.css';

function Dashboard({ darkMode, onToggleTheme }) {
  const {
    loading,
    error,
    viewMode,
    industries,
    locations,
    paginatedCompanies,
    totalPages,
    totalResults,
    retry,
  } = useCompanies();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header darkMode={darkMode} onToggleTheme={onToggleTheme} />

      <Container maxWidth="lg" sx={{ flex: 1, py: 4 }}>
        {/* Hero section */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              mb: 0.5,
              background: 'linear-gradient(135deg, #6C63FF 0%, #00D9A6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Company Directory
          </Typography>
          <Typography variant="subtitle1">
            Discover and explore enterprises across industries and regions
          </Typography>
        </Box>

        {/* Filter bar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            mb: 3,
            p: 2.5,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <SearchBar />
          <FilterPanel industries={industries} locations={locations} />
        </Box>

        {/* Toolbar */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Chip
              label={`${totalResults} result${totalResults !== 1 ? 's' : ''}`}
              size="small"
              sx={{
                bgcolor: 'rgba(108, 99, 255, 0.1)',
                color: 'primary.main',
                fontWeight: 600,
              }}
            />
            <SortControl />
          </Box>
          <ViewToggle />
        </Box>

        {/* Content */}
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorState message={error} onRetry={retry} />
        ) : totalResults === 0 ? (
          <EmptyState />
        ) : (
          <Fade in timeout={400}>
            <Box>
              {viewMode === 'card' ? (
                <Grid container spacing={3}>
                  {paginatedCompanies.map((company) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={company.id}>
                      <CompanyCard company={company} />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <CompanyTable companies={paginatedCompanies} />
              )}

              <Pagination totalPages={totalPages} totalResults={totalResults} />
            </Box>
          </Fade>
        )}
      </Container>

      <Footer />
    </Box>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const theme = useMemo(() => (darkMode ? darkTheme : lightTheme), [darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CompanyProvider>
        <Dashboard darkMode={darkMode} onToggleTheme={() => setDarkMode((d) => !d)} />
      </CompanyProvider>
    </ThemeProvider>
  );
}
