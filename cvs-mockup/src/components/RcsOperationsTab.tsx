import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import type { CaseRecordType, trackingInfoEnum } from '../types/caseRecord';
import { TRACKING_INFO } from '../types/caseRecord';
import { formatMonthDayYear, parseCalendarDate } from '../utils/dates';
import {
  BooleanSelectField,
  ReadOnlyField,
  SelectField,
  TextEntryField,
} from './FieldWidgets';

export type FieldChange = <K extends keyof CaseRecordType>(key: K, value: CaseRecordType[K]) => void;

interface RcsOperationsTabProps {
  values: CaseRecordType;
  onChange: FieldChange;
}

const TRACKING_OPTIONS = (Object.keys(TRACKING_INFO) as trackingInfoEnum[]).map((code) => ({
  value: code,
  label: TRACKING_INFO[code],
}));

const gridSx = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
  gap: 2,
  pt: 1,
};

function ExpandableSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Accordion disableGutters variant="outlined" defaultExpanded>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={gridSx}>{children}</Box>
      </AccordionDetails>
    </Accordion>
  );
}

export default function RcsOperationsTab({ values, onChange }: RcsOperationsTabProps) {
  return (
    <Box>
      <ExpandableSection title="Investigation">
        <SelectField
          label="Tracking Info"
          value={values.trackingInfo}
          options={TRACKING_OPTIONS}
          onChange={(next) => onChange('trackingInfo', next)}
        />
        <ReadOnlyField
          label="Carrier Date Deemed Loss (LIT only)"
          value={
            values.carrierDeemedLossDate
              ? formatMonthDayYear(parseCalendarDate(values.carrierDeemedLossDate))
              : '--'
          }
        />
        <TextEntryField
          label="Root Cause (if CMK Error)"
          value={values.rootCauseCmkError}
          onChange={(next) => onChange('rootCauseCmkError', next)}
        />
        <TextEntryField
          label="CMBE Code"
          value={values.cmbeCode}
          onChange={(next) => onChange('cmbeCode', next)}
        />
        <BooleanSelectField
          label="Police Report"
          value={values.policeReport}
          onChange={(next) => onChange('policeReport', next)}
        />
      </ExpandableSection>

      <ExpandableSection title="Packet">
        <TextEntryField
          label="Packet Info"
          value={values.packetInfo}
          onChange={(next) => onChange('packetInfo', next)}
        />
      </ExpandableSection>

      <ExpandableSection title="Notes">
        <TextEntryField
          label="Short Note"
          value={values.shortNote}
          onChange={(next) => onChange('shortNote', next)}
        />
        <TextEntryField
          label="Long Note"
          value={values.longNote}
          multiline
          onChange={(next) => onChange('longNote', next)}
        />
      </ExpandableSection>
    </Box>
  );
}
