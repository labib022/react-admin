import React from 'react';
import { Link } from 'react-router-dom';

const Error403: React.FC = () => {
  return (
    <div className="auth-bg d-flex min-vh-100">
      <div className="row g-0 justify-content-center w-100 m-xxl-5 px-xxl-4 m-3">
        <div className="col-xxl-3 col-lg-5 col-md-6">
          <a href="/" className="auth-brand d-flex justify-content-center mb-2">
            <img src="/images/logo-dark.png" alt="dark logo" height="26" className="logo-dark" />
            <img src="/images/logo.png" alt="logo light" height="26" className="logo-light" />
          </a>

          <div className="card overflow-hidden">
            <div className="card-body p-4">
              <div className="text-center">
                <h1 className="text-error mb-2">403</h1>
                <h4 className="text-uppercase text-danger mt-3">Access Denied !</h4>
                <p className="text-muted mt-3">
                  You are not authorized to view this page. If you think this is a mistake, please contact support for assistance.
                </p>

                <Link className="btn btn-info mt-3" to="/">
                  <i className="ri-home-4-line me-1"></i> Back to Home
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center mb-0">
            {new Date().getFullYear()} © Adminto - By <span className="fw-bold text-decoration-underline text-uppercase text-reset fs-12">Coderthemes</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Error403;
