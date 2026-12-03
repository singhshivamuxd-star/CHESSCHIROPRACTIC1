import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClinicProvider } from './context/ClinicContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClinicProvider>
      <App />
    </ClinicProvider>
  </StrictMode>
);
