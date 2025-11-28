import React from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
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
              <h4 className="text-uppercase mt-0">Register</h4>
              <p className="text-muted mb-0">Don't have an account? Create your account, it takes less than a minute.</p>
            </div>

            <form>
              <div className="mb-3">
                <label htmlFor="fullname" className="form-label">Full Name</label>
                <input className="form-control" type="text" id="fullname" required placeholder="Enter your name" />
              </div>

              <div className="mb-3">
                <label htmlFor="emailaddress" className="form-label">Email address</label>
                <input className="form-control" type="email" id="emailaddress" required placeholder="Enter your email" />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <div className="input-group input-group-merge">
                  <input type="password" id="password" className="form-control" placeholder="Enter your password" />
                  <button className="input-group-text" type="button">
                    <i className="ri-eye-off-line"></i>
                  </button>
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="confirm-password" className="form-label">Confirm Password</label>
                <div className="input-group input-group-merge">
                  <input type="password" id="confirm-password" className="form-control" placeholder="Confirm your password" />
                  <button className="input-group-text" type="button">
                    <i className="ri-eye-off-line"></i>
                  </button>
                </div>
              </div>

              <div className="mb-3">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="checkbox-signup" />
                  <label className="form-check-label" htmlFor="checkbox-signup">
                    I accept <a href="#" className="text-primary">Terms and Conditions</a>
                  </label>
                </div>
              </div>

              <div className="d-grid mb-3">
                <button className="btn btn-primary" type="submit">
                  <i className="ri-user-add-line me-1"></i> Sign Up
                </button>
              </div>
            </form>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">Already have an account? <Link to="/auth/login" className="text-primary fw-semibold ms-1">Sign In</Link></p>
            </div>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-12 text-center">
            <p className="text-muted bg-body">Sign up with
              <a href="#" className="text-primary fw-semibold ms-1">Facebook</a>,
              <a href="#" className="text-danger fw-semibold ms-1">Google</a>, or
              <a href="#" className="text-info fw-semibold ms-1">Twitter</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
