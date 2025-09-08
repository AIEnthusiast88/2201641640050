import React, { useState } from 'react';
import { CssBaseline, Container, Tabs, Tab } from '@mui/material';
import AppContext from './AppContext';
import UrlShortener from './UrlShortener';
import Statistics from './Statistics';
import { loggingMiddleware } from './middleware/loggingMiddleware';

function App() {
  const [tab, setTab] = useState(0);
  const [data, setData] = useState({ urls: [], clicks: {} });

  const handleAction = (action, payload) => {
    let newState = { ...data };
    if (action === 'CREATE_URL') {
      newState.urls.push(payload);
    }
    if (action === 'CLICK_URL') {
      newState.clicks[payload.shortcode] = newState.clicks[payload.shortcode] || [];
      newState.clicks[payload.shortcode].push(payload.details);
    }
    loggingMiddleware(action, newState);
    setData(newState);
  };

  return (
    <AppContext.Provider value={{ data, handleAction }}>
      <CssBaseline />
      <Container maxWidth="md">
        <Tabs value={tab} onChange={(e, v) => setTab(v)}>
          <Tab label="Shortener" />
          <Tab label="Statistics" />
        </Tabs>
        {tab === 0 ? <UrlShortener /> : <Statistics />}
      </Container>
    </AppContext.Provider>
  );
}

export default App;
