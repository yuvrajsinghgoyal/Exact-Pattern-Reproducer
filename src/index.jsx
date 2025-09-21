// index.jsx - Vite + React 18 entry (no default `import React` to avoid duplicates)
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
if (!container) throw new Error('No root element found (add <div id="root"></div> in index.html).');

createRoot(container).render(<App />);
