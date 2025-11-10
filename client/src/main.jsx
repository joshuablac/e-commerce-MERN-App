import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ShopContext } from './context/ShopCategory.jsx';
import ShopCategory from './context/ShopCategory.jsx';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <ShopCategory>
    <App />
  </ShopCategory>
);
