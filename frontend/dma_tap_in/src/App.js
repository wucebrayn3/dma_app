import './App.css';

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  
  const [token, setToken] = useState(null);
  
  return (
    <div className="App">
      <Router>
        <Routes>

          <Route path='/' element={
            !token ? <Home/> : <Navigate to="/login" replace/>
          }/>
          
          <Route path='/login' element={
            !token ? <Login/> : <Navigate to="/login" replace/>
          }/>
          
          <Route path='/register' element={
            !token ? <Register/> : <Navigate to="/login" replace/>
          }/>

        </Routes>
      </Router>
    </div>
  );
}

export default App;
