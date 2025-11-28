import React from 'react';
import { Link } from 'react-router-dom';

const Logout: React.FC = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-xxl-4 col-lg-5 col-md-6">
        <div className="card">
          <div className="card-body p-4">
            <div className="text-center mb-4">
              <Link to="/">
                <img src="/images/logo-dark.svg" alt="logo" height="28" />
              </Link>
            </div>

            <div className="text-center">
              <div className="mb-4">
                <div className="avatar-xl mx-auto">
                  <span className="avatar-title bg-success-subtle text-success rounded-circle fs-48">
                    <i className="ri-check-line"></i>
                  </span>
                </div>
              </div>

              <h4 className="text-uppercase mt-0 mb-3">See You Again!</h4>
              <p className="text-muted mb-4">
                You are now successfully signed out. You can sign in again to access your account.
              </p>

              <div className="d-grid mb-3">
                <Link to="/auth/login" className="btn btn-primary">
                  <i className="ri-login-box-line me-1"></i> Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
