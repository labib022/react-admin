import React from 'react';

const Spinners: React.FC = () => {
  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Border Spinner</h4>
              <p className="text-muted mb-0">
                Use the border spinners for a lightweight loading indicator.
              </p>
            </div>
            <div className="card-body">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Growing Spinner</h4>
              <p className="text-muted mb-0">
                Use the grow spinners for a different loading indicator style.
              </p>
            </div>
            <div className="card-body">
              <div className="spinner-grow text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Border Spinner Colors</h4>
              <p className="text-muted mb-0">
                Use any of the contextual color utilities for border spinners.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <div key={variant} className={`spinner-border text-${variant}`} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Growing Spinner Colors</h4>
              <p className="text-muted mb-0">
                Use any of the contextual color utilities for growing spinners.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <div key={variant} className={`spinner-grow text-${variant}`} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Spinner Sizes</h4>
              <p className="text-muted mb-0">
                Add <code>.spinner-border-sm</code> or <code>.spinner-grow-sm</code> for smaller spinners.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <div className="spinner-border spinner-border-sm text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <div className="spinner-grow spinner-grow-sm text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="spinner-grow text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="spinner-grow text-success" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Alignment</h4>
              <p className="text-muted mb-0">
                Use flexbox utilities, float utilities, or text alignment utilities.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-center mb-3">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <div className="spinner-border text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="spinner-grow text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Buttons with Spinners</h4>
              <p className="text-muted mb-0">
                Use spinners within buttons to indicate loading states.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <button className="btn btn-primary" type="button" disabled>
                  <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                  Loading...
                </button>
                <button className="btn btn-success" type="button" disabled>
                  <span className="spinner-grow spinner-grow-sm me-1" role="status" aria-hidden="true"></span>
                  Loading...
                </button>
              </div>
              <div className="d-flex flex-wrap gap-2">
                <button className="btn btn-outline-primary" type="button" disabled>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                </button>
                <button className="btn btn-outline-success" type="button" disabled>
                  <span className="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Card Loading States</h4>
              <p className="text-muted mb-0">
                Example of spinners used for card loading states.
              </p>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-6">
                  <div className="card border">
                    <div className="card-body text-center py-4">
                      <div className="spinner-border text-primary mb-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mb-0 text-muted">Loading data...</p>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="card border">
                    <div className="card-body text-center py-4">
                      <div className="spinner-grow text-success mb-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mb-0 text-muted">Processing...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Full Page Loader Example</h4>
              <p className="text-muted mb-0">
                Example of a centered spinner for full page loading states.
              </p>
            </div>
            <div className="card-body">
              <div className="bg-light rounded p-5 text-center">
                <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <h5 className="mt-3 mb-1">Loading Application</h5>
                <p className="text-muted mb-0">Please wait while we prepare everything for you...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Spinners;
