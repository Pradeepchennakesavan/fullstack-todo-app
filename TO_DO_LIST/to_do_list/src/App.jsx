import React from 'react';
import Dashboard from './pages/Dashboard';
import { Routes,Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/dashboard' element = {<Dashboard />} />
        <Route path='/' element = {<Register />} />
        <Route path='/token/' element = {<Login />} />
      </Routes>
    </div>
  );
}

export default App;