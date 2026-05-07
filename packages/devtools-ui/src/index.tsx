import React from 'react';
import { createRoot } from 'react-dom/client';
import { Toolbar } from './Toolbar';
import { styles } from './styles';

let isMounted = false;

export const initDevTools = () => {
  if (isMounted) return;
  if (typeof window === 'undefined') return;

  const container = document.createElement('div');
  container.id = 'renderscope-devtools-root';
  document.body.appendChild(container);

  const shadow = container.attachShadow({ mode: 'open' });
  
  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  shadow.appendChild(styleEl);

  const rootEl = document.createElement('div');
  shadow.appendChild(rootEl);

  const root = createRoot(rootEl);
  root.render(<Toolbar />);
  
  isMounted = true;
  console.log('RenderScope DevTools UI mounted in Shadow DOM.');
};
