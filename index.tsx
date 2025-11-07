import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Find the root element in the HTML to mount the React application.
const rootElement = document.getElementById('root');
if (!rootElement) {
  // This is a critical error, as the app cannot start without a root element.
  throw new Error("Could not find root element to mount to");
}

// Create a root for the React application and render the main App component.
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
