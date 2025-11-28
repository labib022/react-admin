import React from 'react';
import { Link } from 'react-router-dom';

const ConfirmMail: React.FC = () => {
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
                  <span className="avatar-title bg-primary-subtle text-primary rounded-circle fs-48">
                    <i className="ri-mail-check-line"></i>
                  </span>
                </div>
              </div>

              <h4 className="text-uppercase mt-0 mb-3">Check Your Email</h4>
              <p className="text-muted mb-4">
                A email has been sent to <strong>your@email.com</strong>.
                Please check for an email from company and click on the included link to reset your password.
              </p>

              <div className="d-grid mb-3">
                <Link to="/" className="btn btn-primary">
                  <i className="ri-home-line me-1"></i> Back to Home
                </Link>
              </div>

              <p className="text-muted mb-0">
                Didn't receive an email?{' '}
                <a href="#" className="text-primary fw-semibold">Resend</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmMail;
