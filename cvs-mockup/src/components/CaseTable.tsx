import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { Link, Stack, Typography } from '@mui/material';
import type { CaseRecordType } from '../types/caseRecord';
import { RESHIP_STATUS, RESHIP_TYPE } from '../types/caseRecord';
import { formatLastUpdate, formatMonthDay, formatMonthDayYear, parseCalendarDate } from '../utils/dates';

type CaseRow = CaseRecordType & { id: number };

const columns: GridColDef<CaseRow>[] = [
  {
    field: 'origOrderNum',
    headerName: 'Original Order #',
    flex: 1,
    minWidth: 130,
  },
  {
    field: 'reshipOrderNum',
    headerName: 'Reship Order #',
    flex: 1,
    minWidth: 130,
    renderCell: (params) => (
      // Dummy detail route; the detail page will be built next.
      <Link href={`/cases/${params.row.reshipOrderNum}`}>{params.row.reshipOrderNum}</Link>
    ),
  },
  {
    field: 'followUpDate',
    headerName: 'F/U Date',
    type: 'date',
    flex: 1,
    minWidth: 110,
    valueGetter: (_value, row) => (row.followUpDate ? parseCalendarDate(row.followUpDate) : null),
    valueFormatter: (value: Date | null) => (value ? formatMonthDayYear(value) : '----'),
  },
  {
    field: 'assignee',
    headerName: 'Assigned',
    flex: 1,
    minWidth: 130,
  },
  {
    field: 'patientName',
    headerName: 'Member/Drug',
    flex: 1.5,
    minWidth: 180,
    renderCell: (params) => (
      <Stack sx={{ lineHeight: 1.3, py: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {params.row.patientName}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {params.row.drugLabel}
        </Typography>
      </Stack>
    ),
  },
  {
    field: 'reshipStatus',
    headerName: 'Reship Current Status',
    flex: 1.2,
    minWidth: 180,
    valueGetter: (_value, row) => RESHIP_STATUS[row.reshipStatus],
    renderCell: (params) => (
      <Stack sx={{ lineHeight: 1.3, py: 1 }}>
        <Typography variant="body2">{RESHIP_STATUS[params.row.reshipStatus]}</Typography>
        <Typography variant="caption" color="text.secondary">
          {formatMonthDay(new Date(params.row.reshipDateTime))}
        </Typography>
      </Stack>
    ),
  },
  {
    field: 'reshipType',
    headerName: 'Reship Type',
    flex: 1.2,
    minWidth: 180,
    valueGetter: (_value, row) => RESHIP_TYPE[row.reshipType],
    renderCell: (params) => (
      <Stack sx={{ lineHeight: 1.3, py: 1 }}>
        <Typography variant="body2">{RESHIP_TYPE[params.row.reshipType]}</Typography>
        <Typography variant="caption" color="text.secondary">
          {formatMonthDay(new Date(params.row.reshipDateTime))}
        </Typography>
      </Stack>
    ),
  },
  {
    field: 'lastUpdateDate',
    headerName: 'Last Update',
    type: 'dateTime',
    flex: 1,
    minWidth: 120,
    valueGetter: (_value, row) => new Date(row.lastUpdateDate),
    renderCell: (params) => formatLastUpdate(params.row.lastUpdateDate),
  },
];

interface CaseTableProps {
  records: readonly CaseRecordType[];
}

export default function CaseTable({ records }: CaseTableProps) {
  const rows: CaseRow[] = records.map((record, index) => ({ ...record, id: index }));

  return (
    <DataGrid
      rows={rows}
      columns={columns}
      density="compact"
      getRowHeight={() => 'auto'}
      disableRowSelectionOnClick
      pageSizeOptions={[25, 50, 100]}
      initialState={{ pagination: { paginationModel: { pageSize: 25, page: 0 } } }}
      sx={{ height: '100%', bgcolor: 'background.paper' }}
    />
  );
}
