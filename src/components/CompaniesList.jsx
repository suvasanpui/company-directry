
import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Chip } from '@mui/material';

const CompaniesList = ({ companies }) => {
  return (
    <Grid container spacing={4}>
      {companies.map((company) => (
        <Grid item key={company.id} xs={12} sm={6} md={4}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h5" component="div" sx={{ mb: 1 }}>
                {company.name}
              </Typography>
              <Chip label={company.industry} color="primary" size="small" sx={{ mb: 2 }} />
              <Typography variant="body2" sx={{ mb: 2 }}>
                {company.description}
              </Typography>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  {company.location}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default CompaniesList;
