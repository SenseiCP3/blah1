import { useEffect, useState } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import Header from './components/Header';
import StatCard from './components/StatCard';
import CaseFilters from './components/CaseFilters';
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
    // Page is 100vh: banner + stats take the top 40% (the stats section gets
    // whatever is left after the banner), filters are 10%, results are 50%.
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header userName={CURRENT_USER.name} userRole={CURRENT_USER.role} />

      <Box component="section" sx={{ flex: '1 1 0', minHeight: 'fit-content', p: 3, boxSizing: 'border-box' }}>
        <Paper variant="outlined" sx={{ p: 3, height: '100%', boxSizing: 'border-box' }}>
          <Typography variant="overline" color="text.secondary">
            Case Overview
          </Typography>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 1 }}>
            <StatCard label="Awaiting Review" count={counts?.awaitingReview ?? null} />
            <StatCard label="30-Day Follow-up" count={counts?.followUp30Day ?? null} />
            <StatCard label="Resolved (Past 40 Days)" count={counts?.resolvedPast40Days ?? null} />
          </Stack>
        </Paper>
      </Box>

      <Box component="section" sx={{ px: 3, flex: '0 0 auto', height: '10vh', minHeight: 'fit-content', boxSizing: 'border-box' }}>
        <CaseFilters />
      </Box>

      {/* Results table goes here (next step). */}
      <Box component="section" sx={{ p: 3, height: '50vh', boxSizing: 'border-box', flex: '0 0 auto' }} />
    </Box>
  );
}

export default App;
