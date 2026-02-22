import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { Layout } from '@/components/templates/Layout';
import { DashboardPage } from '@/components/pages/DashboardPage';
import { AdminPage } from '@/components/pages/AdminPage';

// ============================================
// APP ROOT
// Sets up all providers:
// 1. QueryClientProvider — TanStack Query for data fetching
// 2. BrowserRouter — React Router for navigation
// 3. Toaster — Toast notifications
//
// CONCEPT: Provider Pattern — wrapping the app with providers
// makes services available to ALL components via hooks.
// No prop drilling needed.
// ============================================

// Create a QueryClient with sensible defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Keep data fresh for 30 seconds
      staleTime: 30 * 1000,
      // Retry failed requests twice
      retry: 2,
      // Refetch when window regains focus
      refetchOnWindowFocus: true,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </Layout>

        {/* Toast notification container */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '10px',
              background: '#333',
              color: '#fff',
              fontSize: '14px',
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;