import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#6C63FF',
      light: '#8B83FF',
      dark: '#4A42D4',
    },
    secondary: {
      main: '#00D9A6',
      light: '#33E0B8',
      dark: '#00B889',
    },
    background: {
      default: '#0A0E1A',
      paper: '#121829',
    },
    text: {
      primary: '#E8EAED',
      secondary: '#9AA0B4',
    },
    divider: 'rgba(108, 99, 255, 0.12)',
    error: {
      main: '#FF5C6B',
    },
    warning: {
      main: '#FFB74D',
    },
    success: {
      main: '#00D9A6',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h6: {
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 500,
      color: '#9AA0B4',
    },
    body2: {
      color: '#9AA0B4',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(18, 24, 41, 0.7)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(108, 99, 255, 0.15)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            border: '1px solid rgba(108, 99, 255, 0.35)',
            boxShadow: '0 12px 40px rgba(108, 99, 255, 0.15)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 12,
          padding: '8px 20px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            '& fieldset': {
              borderColor: 'rgba(108, 99, 255, 0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(108, 99, 255, 0.4)',
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export const lightTheme = createTheme({
  ...theme,
  palette: {
    mode: 'light',
    primary: {
      main: '#6C63FF',
      light: '#8B83FF',
      dark: '#4A42D4',
    },
    secondary: {
      main: '#00B889',
      light: '#33C5A0',
      dark: '#009973',
    },
    background: {
      default: '#F0F2F8',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1D2E',
      secondary: '#6B7194',
    },
    divider: 'rgba(108, 99, 255, 0.1)',
  },
  components: {
    ...theme.components,
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(108, 99, 255, 0.1)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            border: '1px solid rgba(108, 99, 255, 0.25)',
            boxShadow: '0 12px 40px rgba(108, 99, 255, 0.12)',
          },
        },
      },
    },
  },
});

export default theme;
