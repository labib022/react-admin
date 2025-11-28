import React, { useState } from 'react';

const Dropdowns: React.FC = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info'];

  const toggleDropdown = (id: string) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Single Button Dropdowns</h4>
              <p className="text-muted mb-0">
                Any single <code>.btn</code> can be turned into a dropdown toggle.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <div key={variant} className="dropdown">
                    <button
                      className={`btn btn-${variant} dropdown-toggle`}
                      type="button"
                      onClick={() => toggleDropdown(variant)}
                    >
                      {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </button>
                    {openDropdown === variant && (
                      <div className="dropdown-menu show">
                        <a className="dropdown-item" href="#">Action</a>
                        <a className="dropdown-item" href="#">Another action</a>
                        <a className="dropdown-item" href="#">Something else here</a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Outline Dropdowns</h4>
              <p className="text-muted mb-0">
                Outline variant dropdowns with border styling.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <div key={`outline-${variant}`} className="dropdown">
                    <button
                      className={`btn btn-outline-${variant} dropdown-toggle`}
                      type="button"
                      onClick={() => toggleDropdown(`outline-${variant}`)}
                    >
                      {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </button>
                    {openDropdown === `outline-${variant}` && (
                      <div className="dropdown-menu show">
                        <a className="dropdown-item" href="#">Action</a>
                        <a className="dropdown-item" href="#">Another action</a>
                        <a className="dropdown-item" href="#">Something else here</a>
                      </div>
                    )}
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
              <h4 className="header-title">Split Button Dropdowns</h4>
              <p className="text-muted mb-0">
                Create split button dropdowns with virtually the same markup.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.slice(0, 4).map((variant) => (
                  <div key={`split-${variant}`} className="btn-group">
                    <button type="button" className={`btn btn-${variant}`}>
                      {variant.charAt(0).toUpperCase() + variant.slice(1)}
                    </button>
                    <button
                      type="button"
                      className={`btn btn-${variant} dropdown-toggle dropdown-toggle-split`}
                      onClick={() => toggleDropdown(`split-${variant}`)}
                    >
                      <span className="visually-hidden">Toggle Dropdown</span>
                    </button>
                    {openDropdown === `split-${variant}` && (
                      <div className="dropdown-menu show">
                        <a className="dropdown-item" href="#">Action</a>
                        <a className="dropdown-item" href="#">Another action</a>
                        <a className="dropdown-item" href="#">Something else here</a>
                        <div className="dropdown-divider"></div>
                        <a className="dropdown-item" href="#">Separated link</a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Dropdown Sizing</h4>
              <p className="text-muted mb-0">
                Button dropdowns work with buttons of all sizes.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-start gap-2">
                <div className="dropdown">
                  <button
                    className="btn btn-primary btn-lg dropdown-toggle"
                    type="button"
                    onClick={() => toggleDropdown('size-lg')}
                  >
                    Large Button
                  </button>
                  {openDropdown === 'size-lg' && (
                    <div className="dropdown-menu show">
                      <a className="dropdown-item" href="#">Action</a>
                      <a className="dropdown-item" href="#">Another action</a>
                    </div>
                  )}
                </div>
                <div className="dropdown">
                  <button
                    className="btn btn-secondary dropdown-toggle"
                    type="button"
                    onClick={() => toggleDropdown('size-md')}
                  >
                    Default Button
                  </button>
                  {openDropdown === 'size-md' && (
                    <div className="dropdown-menu show">
                      <a className="dropdown-item" href="#">Action</a>
                      <a className="dropdown-item" href="#">Another action</a>
                    </div>
                  )}
                </div>
                <div className="dropdown">
                  <button
                    className="btn btn-success btn-sm dropdown-toggle"
                    type="button"
                    onClick={() => toggleDropdown('size-sm')}
                  >
                    Small Button
                  </button>
                  {openDropdown === 'size-sm' && (
                    <div className="dropdown-menu show">
                      <a className="dropdown-item" href="#">Action</a>
                      <a className="dropdown-item" href="#">Another action</a>
                    </div>
                  )}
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
              <h4 className="header-title">Dropdown with Headers & Dividers</h4>
              <p className="text-muted mb-0">
                Add a header to label sections of actions in any dropdown menu.
              </p>
            </div>
            <div className="card-body">
              <div className="dropdown">
                <button
                  className="btn btn-primary dropdown-toggle"
                  type="button"
                  onClick={() => toggleDropdown('headers')}
                >
                  Dropdown with Headers
                </button>
                {openDropdown === 'headers' && (
                  <div className="dropdown-menu show">
                    <h6 className="dropdown-header">Dropdown header</h6>
                    <a className="dropdown-item" href="#">Action</a>
                    <a className="dropdown-item" href="#">Another action</a>
                    <div className="dropdown-divider"></div>
                    <h6 className="dropdown-header">Another header</h6>
                    <a className="dropdown-item" href="#">Something else here</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Dropdown with Icons</h4>
              <p className="text-muted mb-0">
                Add icons to dropdown items for better visual context.
              </p>
            </div>
            <div className="card-body">
              <div className="dropdown">
                <button
                  className="btn btn-secondary dropdown-toggle"
                  type="button"
                  onClick={() => toggleDropdown('icons')}
                >
                  <i className="ri-settings-3-line me-1"></i> Settings
                </button>
                {openDropdown === 'icons' && (
                  <div className="dropdown-menu show">
                    <a className="dropdown-item" href="#">
                      <i className="ri-user-line me-2"></i> Profile
                    </a>
                    <a className="dropdown-item" href="#">
                      <i className="ri-mail-line me-2"></i> Messages
                    </a>
                    <a className="dropdown-item" href="#">
                      <i className="ri-notification-line me-2"></i> Notifications
                    </a>
                    <div className="dropdown-divider"></div>
                    <a className="dropdown-item text-danger" href="#">
                      <i className="ri-logout-box-line me-2"></i> Logout
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Active & Disabled Items</h4>
              <p className="text-muted mb-0">
                Add <code>.active</code> or <code>.disabled</code> to items in the dropdown.
              </p>
            </div>
            <div className="card-body">
              <div className="dropdown">
                <button
                  className="btn btn-info dropdown-toggle"
                  type="button"
                  onClick={() => toggleDropdown('states')}
                >
                  Dropdown States
                </button>
                {openDropdown === 'states' && (
                  <div className="dropdown-menu show">
                    <a className="dropdown-item" href="#">Regular link</a>
                    <a className="dropdown-item active" href="#">Active link</a>
                    <a className="dropdown-item" href="#">Another link</a>
                    <a className="dropdown-item disabled" href="#">Disabled link</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Dark Dropdown</h4>
              <p className="text-muted mb-0">
                Add <code>.dropdown-menu-dark</code> for a dark dropdown menu.
              </p>
            </div>
            <div className="card-body">
              <div className="dropdown">
                <button
                  className="btn btn-dark dropdown-toggle"
                  type="button"
                  onClick={() => toggleDropdown('dark')}
                >
                  Dark Dropdown
                </button>
                {openDropdown === 'dark' && (
                  <div className="dropdown-menu dropdown-menu-dark show">
                    <a className="dropdown-item active" href="#">Action</a>
                    <a className="dropdown-item" href="#">Another action</a>
                    <a className="dropdown-item" href="#">Something else here</a>
                    <div className="dropdown-divider"></div>
                    <a className="dropdown-item" href="#">Separated link</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dropdowns;
