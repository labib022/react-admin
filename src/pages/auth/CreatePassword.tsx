import React from 'react';
import { Link } from 'react-router-dom';

const CreatePassword: React.FC = () => {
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
              <h4 className="text-uppercase mt-0">Create Password</h4>
              <p className="text-muted mb-0">Create your new password to access your account.</p>
            </div>

            <form>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">New Password</label>
                <div className="input-group input-group-merge">
                  <input type="password" id="password" className="form-control" placeholder="Enter new password" />
                  <button className="input-group-text" type="button">
                    <i className="ri-eye-off-line"></i>
                  </button>
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="confirm-password" className="form-label">Confirm Password</label>
                <div className="input-group input-group-merge">
                  <input type="password" id="confirm-password" className="form-control" placeholder="Confirm new password" />
                  <button className="input-group-text" type="button">
                    <i className="ri-eye-off-line"></i>
                  </button>
                </div>
              </div>

              <div className="d-grid mb-3">
                <button className="btn btn-primary" type="submit">
                  <i className="ri-lock-password-line me-1"></i> Set Password
                </button>
              </div>
            </form>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">Already have an account? <Link to="/auth/login" className="text-primary fw-semibold ms-1">Sign In</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePassword;
