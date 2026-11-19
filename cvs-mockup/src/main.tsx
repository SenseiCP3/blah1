import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import './index.css'
import App from './App.tsx'
import CaseTicket from './components/CaseTicket.tsx'
import CaseStoreProvider from './store/CaseStoreProvider.tsx'
import theme from './theme.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <CaseStoreProvider>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/cases/:reshipOrderNum" element={<CaseTicket />} />
          </Routes>
        </CaseStoreProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
