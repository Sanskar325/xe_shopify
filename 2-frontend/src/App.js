import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TenantSetup from './pages/TenantSetup';

function App(){
  const isLoggedIn = !!localStorage.getItem('user');
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/setup" element={isLoggedIn ? <TenantSetup/> : <Navigate to="/login" /> } />
        <Route path="/" element={isLoggedIn ? <Dashboard/> : <Navigate to="/login" /> } />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
