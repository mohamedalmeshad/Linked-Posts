import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {HeroUIProvider} from "@heroui/react";
import AuthContextProvider from './context/AuthContext.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <HeroUIProvider>
    <AuthContextProvider>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools />
          <App />
      </QueryClientProvider>
    </AuthContextProvider>
  </HeroUIProvider>,
)
