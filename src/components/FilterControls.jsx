
import React, { useState, useEffect } from 'react';
import { TextField, Box, Grid, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const FilterControls = ({ setFilteredCompanies, companies, setSortOption }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');

  const industries = ['All', ...new Set(companies.map((c) => c.industry))];
  const locations = ['All', ...new Set(companies.map((c) => c.location))];

  useEffect(() => {
    let filtered = companies;

    if (searchTerm) {
      filtered = filtered.filter((company) =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (industry && industry !== 'All') {
      filtered = filtered.filter((company) => company.industry === industry);
    }

    if (location && location !== 'All') {
      filtered = filtered.filter((company) => company.location === location);
    }

    setFilteredCompanies(filtered);
  }, [searchTerm, industry, location, companies, setFilteredCompanies]);

  return (
    <Box sx={{ mb: 4 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <TextField
            label="Search by company name"
            variant="outlined"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} sm={3}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Industry</InputLabel>
            <Select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              label="Industry"
            >
              {industries.map((ind) => (
                <MenuItem key={ind} value={ind}>
                  {ind}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={3}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Location</InputLabel>
            <Select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              label="Location"
            >
              {locations.map((loc) => (
                <MenuItem key={loc} value={loc}>
                  {loc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={2}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Sort By</InputLabel>
            <Select
              onChange={(e) => setSortOption(e.target.value)}
              defaultValue="name-asc"
              label="Sort By"
            >
              <MenuItem value="name-asc">Name (A-Z)</MenuItem>
              <MenuItem value="name-desc">Name (Z-A)</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FilterControls;
