import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
// 1. Pehle yeh import add karo
import { BrowserRouter } from 'react-router-dom'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 2. App ko iske andar wrap kar do */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);