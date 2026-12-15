
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/Home';
import Request from './pages/Request';
import Track from './pages/Track';
import Verify from './pages/Verify';
import AdminLogin from './pages/AdminLogin';
import Applications from './pages/Applications';
import Certificates from './pages/Certificates';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('adminToken');

  return token ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/request" element={<Request />} />
      <Route path="/track" element={<Track />} />
      <Route path="/verify" element={<Verify />} />

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        path="/admin/applications"
        element={
          <ProtectedRoute>
            <Applications />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/certificates"
        element={
          <ProtectedRoute>
            <Certificates />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
