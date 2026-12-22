import "./lib/scrollReveal";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import './index.css'; // must come after the SDK styles so our colours win
import App from './App';

const client = new AiConnect({ siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AiConnectProvider client={client} locale="en">
        <App />
      </AiConnectProvider>
    </BrowserRouter>
  </StrictMode>,
);