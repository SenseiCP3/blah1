import { Box, Typography } from '@mui/material';
import type { CaseRecordType } from '../types/caseRecord';
import type { FieldChange } from './RcsOperationsTab';
import { BooleanSelectField, ReadOnlyField, TextEntryField } from './FieldWidgets';

interface PharmacistUpdateTabProps {
  values: CaseRecordType;
  onChange: FieldChange;
}

export default function PharmacistUpdateTab({ values, onChange }: PharmacistUpdateTabProps) {
  return (
    <Box>
      <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1 }}>
        DEA Packet
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 2,
        }}
      >
        <ReadOnlyField label="DEA Number" value={values.deaNumber} />
        <BooleanSelectField
          label="DEA Form"
          value={values.deaForm}
          onChange={(next) => onChange('deaForm', next)}
        />
        <BooleanSelectField
          label="Draft Status"
          value={values.draftStatus}
          trueLabel="Required"
          falseLabel="Not Required"
          onChange={(next) => onChange('draftStatus', next)}
        />
        <TextEntryField
          label="RPh Tracking Number"
          value={values.rphTrackingNumber}
          onChange={(next) => onChange('rphTrackingNumber', next)}
        />
      </Box>
    </Box>
  );
}
