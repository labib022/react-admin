import React from 'react';
import { Link } from 'react-router-dom';

const RecoverPassword: React.FC = () => {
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

            <div className="text-center mb-4">
              <h4 className="text-uppercase mt-0">Reset Password</h4>
              <p className="text-muted mb-0">Enter your email address and we'll send you an email with instructions to reset your password.</p>
            </div>

            <form>
              <div className="mb-3">
                <label htmlFor="emailaddress" className="form-label">Email address</label>
                <input className="form-control" type="email" id="emailaddress" required placeholder="Enter your email" />
              </div>

              <div className="d-grid mb-3">
                <button className="btn btn-primary" type="submit">
                  <i className="ri-mail-send-line me-1"></i> Send Reset Link
                </button>
              </div>
            </form>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">Remember your password? <Link to="/auth/login" className="text-primary fw-semibold ms-1">Sign In</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecoverPassword;
