// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Importing App directly from the same src folder
//import './styles/App.css'; // Import global styles if you have any

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

