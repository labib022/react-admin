import React from 'react';

const Starter: React.FC = () => {
  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Starter Page</h4>
              <p className="text-muted mb-0">
                This is a blank starter page that you can use as a template for your new pages.
              </p>
            </div>
            <div className="card-body">
              <p>Use this page as a starting point for creating new pages in your admin dashboard.</p>

              <h5 className="mt-4">Quick Start Guide</h5>
              <ul>
                <li>Copy this page component to create new pages</li>
                <li>Add your route in <code>src/routes/index.tsx</code></li>
                <li>Add navigation links in the sidebar menu</li>
                <li>Customize the content as needed</li>
              </ul>

              <h5 className="mt-4">Available Components</h5>
              <p>You can use any of the following UI components:</p>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="card border">
                    <div className="card-body">
                      <h6 className="card-title">Basic UI</h6>
                      <p className="card-text small text-muted">
                        Buttons, Cards, Badges, Alerts, Modals, Tabs, and more.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border">
                    <div className="card-body">
                      <h6 className="card-title">Forms</h6>
                      <p className="card-text small text-muted">
                        Input fields, Selects, Checkboxes, Validation, and Layouts.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border">
                    <div className="card-body">
                      <h6 className="card-title">Charts</h6>
                      <p className="card-text small text-muted">
                        ApexCharts with various chart types and configurations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h5>Sample Content</h5>
                <p className="text-muted">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>

              <div className="d-flex gap-2 mt-4">
                <button className="btn btn-primary">
                  <i className="ri-add-line me-1"></i> Add New
                </button>
                <button className="btn btn-outline-secondary">
                  <i className="ri-settings-3-line me-1"></i> Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Starter;
