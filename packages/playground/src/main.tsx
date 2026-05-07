import { initRenderScope } from '@renderscope/framework-adapters';

// MUST be called before any React renders
initRenderScope();

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
