import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
} from '@mui/material';
import { useCases } from '../store/caseStore';
import { NAVY } from '../theme';

interface PendingNavigation {
  to: string;
  state?: unknown;
}

export default function RecentCasesBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { recentReshipOrderNums, removeSeen, unsavedChanges, setUnsavedChanges } = useCases();
  const [pending, setPending] = useState<PendingNavigation | null>(null);

  // Leaving a ticket with unsaved edits asks first.
  const guardedNavigate = (to: string, state?: unknown) => {
    if (unsavedChanges) {
      setPending({ to, state });
    } else {
      navigate(to, { state });
    }
  };

  const confirmDiscard = () => {
    if (!pending) return;
    setUnsavedChanges(false);
    navigate(pending.to, { state: pending.state });
    setPending(null);
  };

  const dashboardPath = '/';

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 3,
          py: 1,
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Button
          variant="outlined"
          onClick={() => guardedNavigate(dashboardPath)}
          sx={{ flex: '0 0 auto', color: NAVY, borderColor: NAVY, whiteSpace: 'nowrap' }}
        >
          Case Management
        </Button>

        <Box sx={{ flex: 1, minWidth: 0, overflowX: 'auto' }}>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'nowrap', width: 'max-content', py: 0.5 }}>
            {recentReshipOrderNums.map((num) => {
              const path = `/cases/${num}`;
              const isActive = location.pathname === path;
              return (
                <Chip
                  key={num}
                  label={num}
                  size="small"
                  color={isActive ? 'primary' : 'default'}
                  variant={isActive ? 'filled' : 'outlined'}
                  onClick={() => guardedNavigate(path, { from: dashboardPath })}
                  onDelete={() => removeSeen(num)}
                  sx={{ flex: '0 0 auto' }}
                />
              );
            })}
          </Stack>
        </Box>
      </Box>

      <Dialog open={pending !== null} onClose={() => setPending(null)}>
        <DialogTitle>Discard unsaved changes?</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure to discard unsaved changes?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPending(null)}>Stay on case</Button>
          <Button color="error" onClick={confirmDiscard}>
            Discard changes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
