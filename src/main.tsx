import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/oswald/latin-400.css';
import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-600.css';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// The HTML file is prerendered at build time, so #root already contains the
// finished page. createRoot replaces it with the live app in one step.
createRoot(document.getElementById('root')!).render(<App />);