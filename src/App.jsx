import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AppLayout from './layout/app-layout'
import LandingPage from './pages/landing'
import Onboarding from './pages/onboarding'
import JobListing from './pages/joblisting'
import JobPage from './pages/job'
import PostJob from './pages/post-job'
import SaveJobs from './pages/saved-job'
import MyJobs from './pages/my-jobs'
// import MyJobsA from './pages/my-jobs-a' // ← Shto këtë nëse ekziston ky komponent
import { ThemeProvider } from "@/components/theme-provider"
import ProtectedRoute from './components/protected-route'
import LeartApp from './pages/JobAdmin'
import { Toaster } from 'sonner'


const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <LandingPage />
      },
      {
        path: '/onboarding', // ← Emër i qartë, nuk përsëritet
        element: (
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        )
      },
      {
        path: '/jobs',
        element: (
          <ProtectedRoute>
            <JobListing />
          </ProtectedRoute>
        )
      },
      {
        path: '/job/:id',
        element: (
          <ProtectedRoute>
            <JobPage />
          </ProtectedRoute>
        )
      },
      {
        path: '/post-job',
        element: (
          <ProtectedRoute>
            <PostJob />
          </ProtectedRoute>
        )
      },
      {
        path: '/saved-jobs',
        element: (
          <ProtectedRoute>
            <SaveJobs />
          </ProtectedRoute>
        )
      },
          {
        path: '/view-jobs',
        element: (
          <ProtectedRoute>
           <LeartApp />
          </ProtectedRoute>
        )
      },
      
      
      {
        path: '/my-jobs',
        element: (
          <ProtectedRoute>
            <MyJobs />
          </ProtectedRoute>
        )
      },
      {
        path: '/job-listing',
        element: (
          <ProtectedRoute>
            <JobListing />
          </ProtectedRoute>
        )
      },
    ]
  }
])

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors closeButton />
    </ThemeProvider>
  )
}

export default App