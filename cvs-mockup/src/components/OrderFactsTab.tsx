import { Box, Stack, Typography } from '@mui/material';
import type { CaseRecordType } from '../types/caseRecord';
import { RESHIP_STATUS, RESHIP_TYPE } from '../types/caseRecord';
import { formatDateTime } from '../utils/dates';

interface Field {
  label: string;
  value: string;
}

interface Section {
  title: string;
  fields: Field[];
}

// Hardcoded member address values for the mockup.
const MEMBER_STATE = 'NY';
const MEMBER_ZIP = '11211';

function buildSections(record: CaseRecordType): Section[] {
  const damagedQty =
    record.drugDamagedQty === null || record.drugDamagedQty === 0 ? '--' : String(record.drugDamagedQty);

  return [
    {
      title: 'Case',
      fields: [
        { label: 'Received', value: formatDateTime(record.receivedDateTime) },
        { label: 'Reship Type', value: RESHIP_TYPE[record.reshipType] },
        { label: 'Reship Date', value: formatDateTime(record.reshipDateTime) },
      ],
    },
    {
      title: 'Order',
      fields: [
        { label: 'Original Order ID', value: record.origOrderNum },
        { label: 'Reship Current Status', value: RESHIP_STATUS[record.reshipStatus] },
        {
          label: 'Original Order Unit Cost',
          value: record.originalOrderUnitCost === null ? '--' : `$${record.originalOrderUnitCost.toFixed(2)}`,
        },
        { label: 'Site', value: record.site },
        { label: 'Client Name', value: record.clientName },
        { label: 'Client Code', value: record.clientCode },
        { label: 'Is C2', value: record.isC2 ? 'Yes' : 'No' },
      ],
    },
    {
      title: 'Member',
      fields: [
        { label: 'Patient Name', value: record.patientName },
        { label: 'State', value: MEMBER_STATE },
        { label: 'Zip Code', value: MEMBER_ZIP },
      ],
    },
    {
      title: 'Rx',
      fields: [
        { label: 'Rx Number', value: record.rxNumber },
        { label: 'Drug Name', value: record.drugName },
        { label: 'NDC', value: String(record.drugNDC) },
        { label: 'Drug Label', value: record.drugLabel },
        { label: 'Dispensed Qty', value: String(record.drugDispensedQty) },
        { label: 'Damaged Qty', value: damagedQty },
      ],
    },
  ];
}

export default function OrderFactsTab({ record }: { record: CaseRecordType }) {
  const sections = buildSections(record);

  return (
    <Stack spacing={3}>
      {sections.map((section) => (
        <Box key={section.title}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1 }}>
            {section.title}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: 2,
            }}
          >
            {section.fields.map((field) => (
              <Box key={field.label}>
                <Typography variant="caption" color="text.secondary" component="div">
                  {field.label}
                </Typography>
                <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                  {field.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Stack>
  );
}
