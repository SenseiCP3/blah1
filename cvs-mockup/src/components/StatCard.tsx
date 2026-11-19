import { Card, CardContent, Typography } from '@mui/material';
import { NAVY } from '../theme';

interface StatCardProps {
  label: string;
  count: number | null;
}

export default function StatCard({ label, count }: StatCardProps) {
  return (
    <Card variant="outlined" sx={{ flex: 1, minWidth: 0 }}>
      <CardContent>
        <Typography variant="subtitle1" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h3" component="div" sx={{ color: NAVY, fontWeight: 600 }}>
          {count ?? '—'}
        </Typography>
      </CardContent>
    </Card>
  );
}
