import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Stack,
  Tab,
  Tabs,
  ToggleButton,
  Typography,
} from '@mui/material';
import Header from './Header';
import OrderFactsTab from './OrderFactsTab';
import RcsOperationsTab from './RcsOperationsTab';
import PharmacistUpdateTab from './PharmacistUpdateTab';
import { useCases } from '../store/caseStore';
import { CASE_STATUS, type CaseRecordType, type caseStatusTypeEnum } from '../types/caseRecord';
import { NAVY } from '../theme';

const MOVE_TO_OPTIONS: readonly caseStatusTypeEnum[] = ['RA', 'RD', 'FU'];

// Background colour for the status bubble.
const CASE_STATUS_COLORS: Record<caseStatusTypeEnum, string> = {
  AR: '#FFF9C4', // light yellow
  FU: '#F8BBD0', // pink
  RD: '#FFCDD2', // light red
  RA: '#C8E6C9', // light green
};

const TABS = ['Order Facts', 'RCS Operations Update', 'Pharmacist Update'] as const;

// Which record fields live on which tab. Filled in once the field list is given;
// used for the per-tab change counts.
const TAB_FIELDS: Record<(typeof TABS)[number], (keyof CaseRecordType)[]> = {
  'Order Facts': [],
  'RCS Operations Update': [
    'trackingInfo',
    'rootCauseCmkError',
    'cmbeCode',
    'policeReport',
    'packetInfo',
    'shortNote',
    'longNote',
  ],
  'Pharmacist Update': ['deaForm', 'draftStatus', 'rphTrackingNumber'],
};

const CURRENT_USER = {
  name: 'Curtis To',
  role: 'Pharmacist',
};

type Draft = Partial<CaseRecordType>;

function formatSavedTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
}

export default function CaseTicket() {
  const { reshipOrderNum = '' } = useParams();
  const { records } = useCases();
  const navigate = useNavigate();
  const location = useLocation();

  const record = records.find((r) => r.reshipOrderNum === reshipOrderNum);
  const returnTo = (location.state as { from?: string } | null)?.from ?? '/';
  const closeTicket = () => navigate(returnTo);

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header userName={CURRENT_USER.name} userRole={CURRENT_USER.role} />

      {record ? (
        <CaseTicketView key={record.reshipOrderNum} record={record} onClose={closeTicket} />
      ) : (
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Case not found
          </Typography>
          <Button variant="outlined" onClick={closeTicket}>
            Close
          </Button>
        </Box>
      )}
    </Box>
  );
}

interface CaseTicketViewProps {
  record: CaseRecordType;
  onClose: () => void;
}

function CaseTicketView({ record, onClose }: CaseTicketViewProps) {
  const { updateCase, markSeen, setUnsavedChanges } = useCases();
  const [draft, setDraft] = useState<Draft>({});
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [confirmingClose, setConfirmingClose] = useState(false);

  // Only fields whose draft value differs from the saved record count as changes.
  const changedKeys = (Object.keys(draft) as (keyof CaseRecordType)[]).filter(
    (key) => draft[key] !== record[key],
  );
  const unsavedCount = changedKeys.length;

  // Add this case to the recent list when its ticket is opened.
  useEffect(() => {
    markSeen(record.reshipOrderNum);
  }, [record.reshipOrderNum, markSeen]);

  // Let the navigation bar know when there are unsaved edits.
  useEffect(() => {
    setUnsavedChanges(unsavedCount > 0);
  }, [unsavedCount, setUnsavedChanges]);

  useEffect(() => () => setUnsavedChanges(false), [setUnsavedChanges]);

  // Saved record with unsaved edits applied; what the tabs display and edit.
  const current: CaseRecordType = { ...record, ...draft };

  const pendingStatus = draft.caseStatus ?? record.caseStatus;
  const moveToValue = MOVE_TO_OPTIONS.includes(pendingStatus) ? pendingStatus : null;

  const setField = <K extends keyof CaseRecordType>(key: K, value: CaseRecordType[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }) as Draft);
  };

  const handleMoveTo = (_event: unknown, value: caseStatusTypeEnum | null) => {
    if (value) {
      setField('caseStatus', value);
      return;
    }
    // Clicking the selected option again toggles it off: drop the pending move so
    // the case goes back to its saved status.
    setDraft((prev) => {
      const next = { ...prev };
      delete next.caseStatus;
      return next;
    });
  };

  const handleSave = () => {
    const patch = Object.fromEntries(changedKeys.map((key) => [key, draft[key]])) as Draft;
    updateCase(record.reshipOrderNum, patch);
    setDraft({});
    setSavedAt(new Date());
  };

  // Closing with unsaved edits asks first; with nothing pending it closes straight away.
  const handleClose = () => {
    if (unsavedCount > 0) {
      setConfirmingClose(true);
    } else {
      onClose();
    }
  };

  const changesText =
    unsavedCount > 0
      ? `${unsavedCount} unsaved ${unsavedCount === 1 ? 'change' : 'changes'}`
      : savedAt
        ? `All Changes saved at ${formatSavedTime(savedAt)}`
        : 'No unsaved changes';

  return (
    <Paper
      variant="outlined"
      sx={{ m: 3, p: 3, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 2, boxSizing: 'border-box' }}
    >
      {/* Header */}
      <Box>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600, color: NAVY }}>
          {record.reshipOrderNum} (Original: {record.origOrderNum})
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {record.drugLabel}
        </Typography>
      </Box>

      {/* Current case status */}
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="body1">
          <strong>Status:</strong>
        </Typography>
        <Chip
          label={CASE_STATUS[record.caseStatus]}
          size="medium"
          sx={{
            bgcolor: CASE_STATUS_COLORS[record.caseStatus],
            color: 'text.primary',
            fontWeight: 600,
            borderRadius: 999,
          }}
        />
      </Stack>

      {/* Move to */}
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography variant="subtitle2">Move to</Typography>
        <Stack direction="row" spacing={1}>
          {MOVE_TO_OPTIONS.map((code) => (
            <ToggleButton
              key={code}
              value={code}
              selected={moveToValue === code}
              size="small"
              onChange={(event, value: caseStatusTypeEnum) =>
                handleMoveTo(event, moveToValue === value ? null : value)
              }
              sx={{ borderRadius: 1, px: 2 }}
            >
              {CASE_STATUS[code]}
            </ToggleButton>
          ))}
        </Stack>
      </Stack>

      {/* Tabs */}
      <Paper variant="outlined" sx={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <Tabs value={activeTab} onChange={(_e, value: number) => setActiveTab(value)}>
          {TABS.map((tab) => {
            const updated = changedKeys.filter((key) => TAB_FIELDS[tab].includes(key)).length;
            return <Tab key={tab} label={updated > 0 ? `${tab} (${updated})` : tab} />;
          })}
        </Tabs>
        <Box sx={{ p: 2, flex: 1, overflow: 'auto' }}>
          {activeTab === 0 && <OrderFactsTab record={current} />}
          {activeTab === 1 && <RcsOperationsTab values={current} onChange={setField} />}
          {activeTab === 2 && <PharmacistUpdateTab values={current} onChange={setField} />}
        </Box>
      </Paper>

      {/* Bottom row */}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          pt: 1,
          borderTop: 1,
          borderColor: 'divider',
          // Pinned to the bottom of the viewport while the rest of the ticket scrolls.
          position: 'sticky',
          bottom: 0,
          zIndex: 1,
          bgcolor: 'background.paper',
        }}
      >
        <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
          <Typography variant="body2">{changesText}</Typography>
          <Typography variant="body2">
            <strong>Move to:</strong> {CASE_STATUS[pendingStatus]}
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={handleClose}>
            Close
          </Button>
          <Button variant="contained" onClick={handleSave} disabled={unsavedCount === 0}>
            Save
          </Button>
        </Stack>
      </Stack>

      <Dialog open={confirmingClose} onClose={() => setConfirmingClose(false)}>
        <DialogTitle>Discard unsaved changes?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This case has {unsavedCount} unsaved {unsavedCount === 1 ? 'change' : 'changes'}. Closing
            the ticket will discard them.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmingClose(false)}>Stay on case</Button>
          <Button color="error" onClick={onClose}>
            Discard and close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
