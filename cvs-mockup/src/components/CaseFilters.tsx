import { useState } from 'react';
import { Button, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import type { CaseTextFilters } from '../utils/caseSearch';

const STATUS_OPTIONS = ['All Statuses', 'Awaiting', 'Approved', 'Denied', 'Follow-Up'] as const;
type StatusOption = (typeof STATUS_OPTIONS)[number];

const DEFAULT_STATUS: StatusOption = 'All Statuses';

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Stack spacing={0.5} sx={{ minWidth: 220, flex: '1 1 220px' }}>
      <Typography variant="body2" component="label" sx={{ fontWeight: 600 }}>
        {label}
      </Typography>
      {children}
    </Stack>
  );
}

interface CaseFiltersProps {
  values: CaseTextFilters;
  onChange: (values: CaseTextFilters) => void;
}

export default function CaseFilters({ values, onChange }: CaseFiltersProps) {
  // Reship status is not wired to the table yet; it only shows the selection.
  const [status, setStatus] = useState<StatusOption>(DEFAULT_STATUS);

  const handleClearAll = () => {
    onChange({ patientName: '', orderNumber: '' });
    setStatus(DEFAULT_STATUS);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2, height: '10vh', minHeight: 'fit-content', boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-end', flexWrap: 'wrap', width: '100%' }}>
        <FilterField label="Patient Name">
          <TextField
            size="small"
            placeholder="Search by patient name"
            value={values.patientName}
            onChange={(e) => onChange({ ...values, patientName: e.target.value })}
            slotProps={{ htmlInput: { 'aria-label': 'Patient Name' } }}
          />
        </FilterField>

        <FilterField label="Order Number (Original or Reship)">
          <TextField
            size="small"
            placeholder="Order #"
            value={values.orderNumber}
            onChange={(e) => onChange({ ...values, orderNumber: e.target.value })}
            slotProps={{ htmlInput: { 'aria-label': 'Order Number' } }}
          />
        </FilterField>

        <FilterField label="Reship Current Status">
          <TextField
            select
            size="small"
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusOption)}
            slotProps={{ select: { inputProps: { 'aria-label': 'Reship Current Status' } } }}
          >
            {STATUS_OPTIONS.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </FilterField>

        <Stack direction="row" spacing={1}>
          <Button variant="outlined">More Filters</Button>
          <Button variant="text" onClick={handleClearAll}>
            Clear all
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
