import React from 'react';
import { Link } from 'react-router-dom';

const Error404Alt: React.FC = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-4">
        <div className="text-center">
          <img src="/images/error/error-404.png" height="230" alt="File not found" />

          <h1 className="text-error mt-4">404</h1>
          <h4 className="text-uppercase text-danger mt-3">Page Not Found</h4>
          <p className="text-muted mt-3">
            It's looking like you may have taken a wrong turn. Don't worry... it happens to the best of us. Here's a little tip that might help you get back on track.
          </p>

          <Link className="btn btn-info mt-3" to="/">
            <i className="ri-home-4-line me-1"></i> Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error404Alt;
