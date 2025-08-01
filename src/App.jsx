import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/Navigation';
import Home from './pages/HomePage';
import ContentPage from './components/ContentPage';
import NotFound from './pages/NotFound';

// Root component for the main layout and sets up routing for the application.
const App = () => {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:objectId" element={<ContentPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
