import { useEffect, useState } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import Header from './components/Header';
import StatCard from './components/StatCard';
import { fetchCaseCounts, type CaseCounts } from './data/caseCounts';

const CURRENT_USER = {
  name: 'Curtis To',
  role: 'Pharmacist',
};

function App() {
  const [counts, setCounts] = useState<CaseCounts | null>(null);

  useEffect(() => {
    let active = true;
    fetchCaseCounts().then((data) => {
      if (active) setCounts(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header userName={CURRENT_USER.name} userRole={CURRENT_USER.role} />

      <Box component="main" sx={{ p: 3 }}>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="overline" color="text.secondary">
            Case Overview
          </Typography>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 1 }}>
            <StatCard label="Awaiting Review" count={counts?.awaitingReview ?? null} />
            <StatCard label="30-Day Follow-up" count={counts?.followUp30Day ?? null} />
            <StatCard label="Resolved (Past 40 Days)" count={counts?.resolvedPast40Days ?? null} />
          </Stack>
        </Paper>

        {/* Reserved for the case list, filters and search (next steps). */}
        <Box sx={{ minHeight: '60vh', mt: 3 }} />
      </Box>
    </Box>
  );
}

export default App;
