import React from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { CssBaseline, Container, Typography } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { lightTheme } from './theme/theme';
import { store } from './store';
import { OperatorsTableHybrid } from './components/OperatorsTableHybrid';

const queryClient = new QueryClient();

const AppContent: React.FC = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ mb: 3, color: 'text.primary' }}>
        Оператори
      </Typography>
      
      <OperatorsTableHybrid />
    </Container>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <MuiThemeProvider theme={lightTheme}>
          <StyledThemeProvider theme={lightTheme}>
            <CssBaseline />
            <AppContent />
          </StyledThemeProvider>
        </MuiThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
