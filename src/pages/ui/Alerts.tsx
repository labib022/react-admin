import React, { useState } from 'react';

const Alerts: React.FC = () => {
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];

  const dismissAlert = (id: string) => {
    setDismissedAlerts([...dismissedAlerts, id]);
  };

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Alerts</h4>
              <p className="text-muted mb-0">
                Provide contextual feedback messages for typical user actions.
              </p>
            </div>
            <div className="card-body">
              {variants.map((variant) => (
                <div key={variant} className={`alert alert-${variant}`} role="alert">
                  A simple {variant} alert—check it out!
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Dismissing Alerts</h4>
              <p className="text-muted mb-0">
                Add a dismiss button and the <code>.alert-dismissible</code> class.
              </p>
            </div>
            <div className="card-body">
              {variants.slice(0, 4).map((variant) => (
                !dismissedAlerts.includes(`dismiss-${variant}`) && (
                  <div key={variant} className={`alert alert-${variant} alert-dismissible fade show`} role="alert">
                    A dismissible {variant} alert!
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => dismissAlert(`dismiss-${variant}`)}
                    ></button>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Alerts with Icons</h4>
              <p className="text-muted mb-0">
                Use icons to add more visual context to your alerts.
              </p>
            </div>
            <div className="card-body">
              <div className="alert alert-primary d-flex align-items-center" role="alert">
                <i className="ri-information-line me-2 fs-20"></i>
                <div>An example alert with an icon</div>
              </div>
              <div className="alert alert-success d-flex align-items-center" role="alert">
                <i className="ri-check-line me-2 fs-20"></i>
                <div>An example success alert with an icon</div>
              </div>
              <div className="alert alert-warning d-flex align-items-center" role="alert">
                <i className="ri-error-warning-line me-2 fs-20"></i>
                <div>An example warning alert with an icon</div>
              </div>
              <div className="alert alert-danger d-flex align-items-center" role="alert">
                <i className="ri-close-circle-line me-2 fs-20"></i>
                <div>An example danger alert with an icon</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Alerts with Links</h4>
              <p className="text-muted mb-0">
                Use the <code>.alert-link</code> class to quickly provide matching colored links.
              </p>
            </div>
            <div className="card-body">
              {variants.slice(0, 4).map((variant) => (
                <div key={variant} className={`alert alert-${variant}`} role="alert">
                  A simple {variant} alert with{' '}
                  <a href="#" className="alert-link">an example link</a>. Give it a click if you like.
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Outline Alerts</h4>
              <p className="text-muted mb-0">
                Use <code>.alert-outline-*</code> for outline alerts.
              </p>
            </div>
            <div className="card-body">
              <div className="alert border border-primary text-primary" role="alert">
                A simple outline primary alert!
              </div>
              <div className="alert border border-success text-success" role="alert">
                A simple outline success alert!
              </div>
              <div className="alert border border-warning text-warning" role="alert">
                A simple outline warning alert!
              </div>
              <div className="alert border border-danger text-danger" role="alert">
                A simple outline danger alert!
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Additional Content</h4>
              <p className="text-muted mb-0">
                Alerts can also contain additional HTML elements like headings and paragraphs.
              </p>
            </div>
            <div className="card-body">
              <div className="alert alert-success" role="alert">
                <h4 className="alert-heading">Well done!</h4>
                <p>
                  Aww yeah, you successfully read this important alert message. This example text
                  is going to run a bit longer so that you can see how spacing within an alert works.
                </p>
                <hr />
                <p className="mb-0">
                  Whenever you need to, be sure to use margin utilities to keep things nice and tidy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Alerts;
