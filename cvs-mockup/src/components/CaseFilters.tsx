import { useState } from 'react';
import { Button, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';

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

export default function CaseFilters() {
  const [patientName, setPatientName] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [status, setStatus] = useState<StatusOption>(DEFAULT_STATUS);

  const handleClearAll = () => {
    setPatientName('');
    setOrderNumber('');
    setStatus(DEFAULT_STATUS);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2, height: '10vh', minHeight: 'fit-content', boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-end', flexWrap: 'wrap', width: '100%' }}>
        <FilterField label="Patient Name">
          <TextField
            size="small"
            placeholder="Search by patient name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            slotProps={{ htmlInput: { 'aria-label': 'Patient Name' } }}
          />
        </FilterField>

        <FilterField label="Order Number (Original or Reship)">
          <TextField
            size="small"
            placeholder="Order #"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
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
