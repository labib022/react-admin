import React from 'react';
import { Link } from 'react-router-dom';

const Error503: React.FC = () => {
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
                <h1 className="text-error mb-2">503</h1>
                <h4 className="text-uppercase text-danger mt-3">Services Unavailable !</h4>
                <h5 className="text-muted mt-3">This site is temporarily down for improvements.</h5>
                <p className="text-muted mt-3">
                  The server is currently unable to handle the request due to temporary overload or maintenance. Please try again later.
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

export default Error503;
