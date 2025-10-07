import { createTheme } from '@mui/material/styles';

export const colors = {
  white: '#ffffff',
  black: '#000000',
  primaryText: '#333333',
  secondaryText: '#666666',
  lightText: '#6b7280',
  border: '#e0e0e0',
  lightBackground: '#f5f5f5',
  hoverBackground: '#e8e8e8',
  shadow: 'rgba(0, 0, 0, 0.1)',
  red: '#F04259',
} as const;

export const lightTheme = createTheme({
  typography: {
    fontFamily: 'Rubik, -apple-system, "Roboto", "Ubuntu", sans-serif',
  },
  palette: {
    mode: 'light',
    background: {
      default: colors.white,
      paper: colors.white,
    },
    text: {
      primary: colors.primaryText,
      secondary: colors.secondaryText,
    },
  },
  components: {
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: colors.hoverBackground,
          },
        },
      },
    },
  },
});
