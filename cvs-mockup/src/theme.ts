import { createTheme } from '@mui/material/styles';

export const NAVY = '#001F5B';

const theme = createTheme({
  palette: {
    primary: { main: NAVY },
    background: { default: '#f4f6fa' },
  },
  typography: {
    fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
  },
});

export default theme;
