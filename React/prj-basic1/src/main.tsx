import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const root = document.querySelector<HTMLDivElement>("#root");
if (!root) {
  throw new Error("falta el div id del root");
}


createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
