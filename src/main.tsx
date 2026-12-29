import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import '@fontsource-variable/manrope'
import { routeTree } from './routeTree.gen'
import './App.css'

// Devtools are only fetched in development, keeping them out of the production bundle.
const RouterDevtools = import.meta.env.DEV
  ? lazy(() => import('@tanstack/router-devtools').then((m) => ({ default: m.TanStackRouterDevtools })))
  : () => null

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 10,
      gcTime: 1000 * 60 * 5,
    },
  },
})

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
  context: { queryClient },
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Suspense>
        <RouterDevtools router={router} />
      </Suspense>
    </QueryClientProvider>
  </StrictMode>,
)
