import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Layout } from '@/components/layout';
import { ThemeProvider } from '@/context/ThemeProvider';
import { EmergencyProvider } from '@/context/EmergencyContext';

import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import Analyze from '@/pages/Analyze';
import FirstAid from '@/pages/FirstAid';
import Nearby from '@/pages/Nearby';
import Sos from '@/pages/Sos';
import History from '@/pages/History';
import Settings from '@/pages/Settings';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* App Routes wrapped in Layout */}
      <Route path="/dashboard">
        <Layout><Dashboard /></Layout>
      </Route>
      <Route path="/analyze">
        <Layout><Analyze /></Layout>
      </Route>
      <Route path="/first-aid">
        <Layout><FirstAid /></Layout>
      </Route>
      <Route path="/nearby">
        <Layout><Nearby /></Layout>
      </Route>
      <Route path="/sos">
        <Layout><Sos /></Layout>
      </Route>
      <Route path="/history">
        <Layout><History /></Layout>
      </Route>
      <Route path="/settings">
        <Layout><Settings /></Layout>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <EmergencyProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <AppRoutes />
            </WouterRouter>
            <Toaster />
          </EmergencyProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
