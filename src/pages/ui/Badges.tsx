import React from 'react';

const Badges: React.FC = () => {
  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Badges</h4>
              <p className="text-muted mb-0">
                Badges scale to match the size of the immediate parent element.
              </p>
            </div>
            <div className="card-body">
              <h1>Example heading <span className="badge bg-secondary">New</span></h1>
              <h2>Example heading <span className="badge bg-secondary">New</span></h2>
              <h3>Example heading <span className="badge bg-secondary">New</span></h3>
              <h4>Example heading <span className="badge bg-secondary">New</span></h4>
              <h5>Example heading <span className="badge bg-secondary">New</span></h5>
              <h6>Example heading <span className="badge bg-secondary">New</span></h6>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Contextual Badges</h4>
              <p className="text-muted mb-0">
                Add any of the below mentioned modifier classes to change the appearance.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <span key={variant} className={`badge bg-${variant} ${variant === 'light' ? 'text-dark' : ''}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </span>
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
              <h4 className="header-title">Pill Badges</h4>
              <p className="text-muted mb-0">
                Use the <code>.rounded-pill</code> modifier class to make badges more rounded.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <span key={variant} className={`badge rounded-pill bg-${variant} ${variant === 'light' ? 'text-dark' : ''}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Soft Badges</h4>
              <p className="text-muted mb-0">
                Use <code>.bg-*-subtle</code> and <code>.text-*</code> for soft badges.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.slice(0, -2).map((variant) => (
                  <span key={variant} className={`badge bg-${variant}-subtle text-${variant}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </span>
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
              <h4 className="header-title">Outline Badges</h4>
              <p className="text-muted mb-0">
                Using the <code>.badge-outline-*</code> classes for outline badges.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.slice(0, -2).map((variant) => (
                  <span key={variant} className={`badge border border-${variant} text-${variant}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Badges in Buttons</h4>
              <p className="text-muted mb-0">
                Badges can be used as part of buttons to provide a counter.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary">
                  Notifications <span className="badge bg-light text-dark ms-1">4</span>
                </button>
                <button type="button" className="btn btn-success">
                  Messages <span className="badge bg-danger ms-1">2</span>
                </button>
                <button type="button" className="btn btn-outline-primary position-relative">
                  Inbox
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    99+
                    <span className="visually-hidden">unread messages</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Badges with Icons</h4>
              <p className="text-muted mb-0">
                Combine badges with icons for more visual information.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-primary">
                  <i className="ri-star-line me-1"></i> Featured
                </span>
                <span className="badge bg-success">
                  <i className="ri-check-line me-1"></i> Verified
                </span>
                <span className="badge bg-danger">
                  <i className="ri-close-line me-1"></i> Rejected
                </span>
                <span className="badge bg-warning text-dark">
                  <i className="ri-time-line me-1"></i> Pending
                </span>
                <span className="badge bg-info">
                  <i className="ri-information-line me-1"></i> Info
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Positioned Badges</h4>
              <p className="text-muted mb-0">
                Use utilities to modify a badge and position it in the corner of a link or button.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-4">
                <button type="button" className="btn btn-primary position-relative">
                  Mails
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    +99
                  </span>
                </button>
                <button type="button" className="btn btn-secondary position-relative">
                  Alerts
                  <span className="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle">
                    <span className="visually-hidden">New alerts</span>
                  </span>
                </button>
                <span className="avatar-sm position-relative">
                  <img src="/images/users/avatar-1.svg" alt="" className="rounded-circle" />
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                    2
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Badges;
