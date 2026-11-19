import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Paper, Stack, Typography } from '@mui/material';
import Header from './components/Header';
import StatCard from './components/StatCard';
import CaseFilters from './components/CaseFilters';
import CaseTable from './components/CaseTable';
import { useCases } from './store/caseStore';
import {
  countCasesByCategory,
  filterCasesByCategory,
  isCaseCategory,
  type CaseCategory,
} from './data/caseCategories';
import { EMPTY_TEXT_FILTERS, filterCasesByText, type CaseTextFilters } from './utils/caseSearch';

const CURRENT_USER = {
  name: 'Curtis To',
  role: 'Pharmacist',
};

function App() {
  // The selected card lives in the URL so it survives opening and closing a ticket.
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const category: CaseCategory = isCaseCategory(categoryParam) ? categoryParam : 'awaitingReview';
  const setCategory = (next: CaseCategory) => setSearchParams({ category: next }, { replace: true });

  const { records } = useCases();

  // Counts and the table both come from the same records and category mapping,
  // so the card numbers always match the rows shown.
  const counts = useMemo(() => countCasesByCategory(records), [records]);

  const [textFilters, setTextFilters] = useState<CaseTextFilters>(EMPTY_TEXT_FILTERS);

  // The table shows the selected category narrowed by the patient / order filters.
  const visibleCases = useMemo(
    () => filterCasesByText(filterCasesByCategory(records, category), textFilters),
    [records, category, textFilters],
  );

  return (
    // Page is 100vh: banner + stats take the top 40% (the stats section gets
    // whatever is left after the banner), filters are 10%, results are 50%.
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header userName={CURRENT_USER.name} userRole={CURRENT_USER.role} />

      <Box component="section" sx={{ flex: '1 1 0', minHeight: 'fit-content', p: 3, boxSizing: 'border-box' }}>
        <Paper variant="outlined" sx={{ p: 3, height: '100%', boxSizing: 'border-box' }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
            LIT Cases
          </Typography>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 1 }}>
            <StatCard
              label="Awaiting Review"
              count={counts.awaitingReview}
              selected={category === 'awaitingReview'}
              onClick={() => setCategory('awaitingReview')}
            />
            <StatCard
              label="30-Day Follow-up"
              count={counts.followUp}
              selected={category === 'followUp'}
              onClick={() => setCategory('followUp')}
            />
            <StatCard
              label="Resolved (Past 40 Days)"
              count={counts.resolved}
              selected={category === 'resolved'}
              onClick={() => setCategory('resolved')}
            />
          </Stack>
        </Paper>
      </Box>

      <Box component="section" sx={{ px: 3, flex: '0 0 auto', height: '10vh', minHeight: 'fit-content', boxSizing: 'border-box' }}>
        <CaseFilters values={textFilters} onChange={setTextFilters} />
      </Box>

      <Box component="section" sx={{ p: 3, height: '50vh', boxSizing: 'border-box', flex: '0 0 auto' }}>
        <CaseTable records={visibleCases} />
      </Box>
    </Box>
  );
}

export default App;
