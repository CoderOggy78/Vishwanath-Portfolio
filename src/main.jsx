import React from 'react';
import ReactDOM from 'react-dom/client';
import AgentsAtWork from './AgentsAtWork';
import { getCurrentRoute } from './routes';

const route = getCurrentRoute();
if (route?.path !== '/') {
  document.title = `${route?.title || 'Page not found'} | Vishwanath Barve`;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AgentsAtWork route={route} />
  </React.StrictMode>
);
