import React from 'react';
import { Link } from 'react-router-dom';

const Error404: React.FC = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-6 col-xl-5">
        <div className="card">
          <div className="card-body p-4">
            <div className="text-center">
              <img src="/images/error/error-404.svg" alt="404" className="img-fluid" style={{ maxHeight: '300px' }} />
              <h1 className="text-error mb-4 mt-4">404</h1>
              <h4 className="text-uppercase text-danger mb-3">Page Not Found</h4>
              <p className="text-muted mb-4">
                It's looking like you may have taken a wrong turn. Don't worry... it happens to the best of us.
              </p>
              <Link to="/" className="btn btn-primary">
                <i className="ri-home-line me-1"></i> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Error404;
