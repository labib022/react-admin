import React from 'react';
import { Link } from 'react-router-dom';

const LockScreen: React.FC = () => {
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
              <img src="/images/users/avatar-1.svg" alt="user" className="rounded-circle avatar-xl" />
              <h4 className="mt-3 mb-0">Nowak Helme</h4>
              <p className="text-muted mb-0">Enter your password to access the admin.</p>
            </div>

            <form>
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <div className="input-group input-group-merge">
                  <input type="password" id="password" className="form-control" placeholder="Enter your password" />
                  <button className="input-group-text" type="button">
                    <i className="ri-eye-off-line"></i>
                  </button>
                </div>
              </div>

              <div className="d-grid mb-3">
                <Link to="/" className="btn btn-primary">
                  <i className="ri-lock-unlock-line me-1"></i> Unlock
                </Link>
              </div>

              <div className="text-center">
                <p className="text-muted mb-0">Not you? <Link to="/auth/login" className="text-primary fw-semibold ms-1">Sign In here</Link></p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LockScreen;
