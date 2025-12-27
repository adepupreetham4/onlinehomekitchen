import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';
import EditOrder from './components/EditOrder';
// import LandingPage from './components/LandingPage'; // No longer needed as root
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <h1>🍽️ Online Kitchen</h1> {/* Main title */}
        <Routes>
          {/* Public Routes */}
          {/* Make the root path "/" directly point to the LoginForm */}
          <Route path="/" element={<LoginForm />} />
          {/* The /login route can still exist for explicit navigation, but / will also show it */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />

          {/* Protected Routes - only accessible if logged in */}
          <Route
            path="/orders"
            element={<PrivateRoute><OrderList /></PrivateRoute>}
          />
          <Route
            path="/create"
            element={<PrivateRoute><OrderForm /></PrivateRoute>}
          />
          <Route
            path="/edit/:id"
            element={<PrivateRoute><EditOrder /></PrivateRoute>}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;