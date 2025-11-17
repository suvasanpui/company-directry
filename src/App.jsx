
import React, { useState, useEffect } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Box,
  Paper,
} from '@mui/material';
import theme from './theme/theme';
import CompaniesList from './components/CompaniesList';
import FilterControls from './components/FilterControls';
import Pagination from './components/Pagination';
import companiesData from './companies.json';

function App() {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 6;

  useEffect(() => {
    const fetchData = () => {
      try {
        setTimeout(() => {
          setCompanies(companiesData);
          setFilteredCompanies(companiesData);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch companies data.');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const sortedCompanies = [...filteredCompanies].sort((a, b) => {
      if (sortOption === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortOption === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      return 0;
    });
    setFilteredCompanies(sortedCompanies);
    setCurrentPage(1); // Reset to first page after sorting
  }, [sortOption]);

  const indexOfLastCompany = currentPage * companiesPerPage;
  const indexOfFirstCompany = indexOfLastCompany - companiesPerPage;
  const currentCompanies = filteredCompanies.slice(
    indexOfFirstCompany,
    indexOfLastCompany
  );

  const totalPages = Math.ceil(filteredCompanies.length / companiesPerPage);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Paper sx={{ background: '#121212', minHeight: '100vh', py: 5 }}>
        <Container>
          <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 5 }}>
            Companies Directory
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <FilterControls
            setFilteredCompanies={setFilteredCompanies}
            companies={companies}
            setSortOption={setSortOption}
          />
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <CompaniesList companies={currentCompanies} />
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  totalPages={totalPages}
                  currentPage={currentPage}
                  onPageChange={setCurrentPage}
                />
              </Box>
            </>
          )}
        </Container>
      </Paper>
    </ThemeProvider>
  );
}

export default App;
