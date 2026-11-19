import { Card, CardActionArea, CardContent, Typography } from '@mui/material';
import { NAVY } from '../theme';

interface StatCardProps {
  label: string;
  count: number | null;
  selected?: boolean;
  onClick?: () => void;
}

export default function StatCard({ label, count, selected = false, onClick }: StatCardProps) {
  const textColor = selected ? '#fff' : 'text.secondary';
  const countColor = selected ? '#fff' : NAVY;

  return (
    <Card
      variant="outlined"
      sx={{
        flex: 1,
        minWidth: 0,
        bgcolor: selected ? NAVY : 'background.paper',
        borderColor: NAVY,
        borderWidth: selected ? 2 : 1,
      }}
    >
      <CardActionArea onClick={onClick} aria-pressed={selected} sx={{ height: '100%' }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ color: textColor }}>
            {label}
          </Typography>
          <Typography variant="h3" component="div" sx={{ color: countColor, fontWeight: 600 }}>
            {count ?? '—'}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
