import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout: React.FC = () => {
  return (
    <div className="auth-bg d-flex min-vh-100 justify-content-center align-items-center">
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
