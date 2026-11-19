import { AppBar, Box, Button, Stack, Toolbar, Typography } from '@mui/material';
import { NAVY } from '../theme';

interface HeaderProps {
  userName: string;
  userRole: string;
}

export default function Header({ userName, userRole }: HeaderProps) {
  return (
    <AppBar position="sticky" elevation={2} sx={{ bgcolor: NAVY, top: 0 }}>
      <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
        <Typography variant="h6" component="div" sx={{ color: '#fff', fontWeight: 600 }}>
          ACME Health
        </Typography>

        <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
          <Box sx={{ color: '#fff', whiteSpace: 'nowrap' }}>
            <Typography variant="body2" component="span" sx={{ fontWeight: 600 }}>
              {userName}
            </Typography>
          </Box>
          <Box sx={{ color: '#fff', whiteSpace: 'nowrap' }}>
            <Typography variant="body2" component="span">
              {userRole}
            </Typography>
          </Box>
          <Button variant="outlined" sx={{ color: '#fff', borderColor: '#fff' }}>
            Log out
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
