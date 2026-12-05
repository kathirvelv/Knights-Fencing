import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StylesCalculatorPage from './pages/StylesCalculatorPage';
import ScheduleEstimatePage from './pages/ScheduleEstimatePage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/styles-calculator" element={<StylesCalculatorPage />} />
          <Route path="/schedule-estimate" element={<ScheduleEstimatePage />} />
          {/* Friendly aliases & fallback */}
          <Route path="/styles" element={<Navigate to="/styles-calculator" replace />} />
          <Route path="/calculator" element={<Navigate to="/styles-calculator" replace />} />
          <Route path="/estimate" element={<Navigate to="/schedule-estimate" replace />} />
          <Route path="/schedule" element={<Navigate to="/schedule-estimate" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
