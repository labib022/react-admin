import React, { useState } from 'react';

const Tooltips: React.FC = () => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Tooltips</h4>
              <p className="text-muted mb-0">
                Hover over the buttons to see tooltips in action.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onMouseEnter={() => setActiveTooltip('default')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Hover me
                  </button>
                  {activeTooltip === 'default' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Default tooltip</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Tooltip on Links</h4>
              <p className="text-muted mb-0">
                Tooltips can also be attached to links.
              </p>
            </div>
            <div className="card-body">
              <p>
                Hover over the{' '}
                <span className="position-relative d-inline-block">
                  <a
                    href="#"
                    className="link-primary"
                    onMouseEnter={() => setActiveTooltip('link')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    highlighted word
                  </a>
                  {activeTooltip === 'link' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px', whiteSpace: 'nowrap' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Tooltip on a link!</div>
                    </div>
                  )}
                </span>
                {' '}to see the tooltip.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Four Directions</h4>
              <p className="text-muted mb-0">
                Hover over the buttons below to see the four tooltips directions: top, right, bottom, and left.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onMouseEnter={() => setActiveTooltip('top')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Tooltip on top
                  </button>
                  {activeTooltip === 'top' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Tooltip on top</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-success"
                    onMouseEnter={() => setActiveTooltip('right')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Tooltip on right
                  </button>
                  {activeTooltip === 'right' && (
                    <div className="tooltip bs-tooltip-end show" style={{ position: 'absolute', top: '50%', left: '100%', transform: 'translateY(-50%)', marginLeft: '5px' }}>
                      <div className="tooltip-arrow"></div>
                      <div className="tooltip-inner">Tooltip on right</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-info"
                    onMouseEnter={() => setActiveTooltip('bottom')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Tooltip on bottom
                  </button>
                  {activeTooltip === 'bottom' && (
                    <div className="tooltip bs-tooltip-bottom show" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Tooltip on bottom</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-warning"
                    onMouseEnter={() => setActiveTooltip('left')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Tooltip on left
                  </button>
                  {activeTooltip === 'left' && (
                    <div className="tooltip bs-tooltip-start show" style={{ position: 'absolute', top: '50%', right: '100%', transform: 'translateY(-50%)', marginRight: '5px' }}>
                      <div className="tooltip-arrow"></div>
                      <div className="tooltip-inner">Tooltip on left</div>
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
              <h4 className="header-title">HTML in Tooltips</h4>
              <p className="text-muted mb-0">
                Tooltips can contain HTML markup for richer content.
              </p>
            </div>
            <div className="card-body">
              <div className="position-relative d-inline-block">
                <button
                  type="button"
                  className="btn btn-danger"
                  onMouseEnter={() => setActiveTooltip('html')}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  Tooltip with HTML
                </button>
                {activeTooltip === 'html' && (
                  <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                    <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                    <div className="tooltip-inner">
                      <em>Tooltip</em> <u>with</u> <strong>HTML</strong>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Disabled Elements</h4>
              <p className="text-muted mb-0">
                Elements with the disabled attribute need a wrapper element.
              </p>
            </div>
            <div className="card-body">
              <div className="position-relative d-inline-block">
                <span
                  className="d-inline-block"
                  tabIndex={0}
                  onMouseEnter={() => setActiveTooltip('disabled')}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  <button className="btn btn-primary" type="button" disabled>
                    Disabled button
                  </button>
                </span>
                {activeTooltip === 'disabled' && (
                  <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                    <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                    <div className="tooltip-inner">Tooltip on disabled button</div>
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
              <h4 className="header-title">Colored Tooltips</h4>
              <p className="text-muted mb-0">
                Customize tooltip colors with utility classes.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onMouseEnter={() => setActiveTooltip('primary')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Primary
                  </button>
                  {activeTooltip === 'primary' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner bg-primary">Primary tooltip</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-outline-success"
                    onMouseEnter={() => setActiveTooltip('success')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Success
                  </button>
                  {activeTooltip === 'success' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner bg-success">Success tooltip</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onMouseEnter={() => setActiveTooltip('danger')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Danger
                  </button>
                  {activeTooltip === 'danger' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner bg-danger">Danger tooltip</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-outline-warning"
                    onMouseEnter={() => setActiveTooltip('warning')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    Warning
                  </button>
                  {activeTooltip === 'warning' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner bg-warning text-dark">Warning tooltip</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Icon Tooltips</h4>
              <p className="text-muted mb-0">
                Add tooltips to icons for additional context.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-3">
                <div className="position-relative d-inline-block">
                  <i
                    className="ri-home-line fs-24 text-primary"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveTooltip('icon-home')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  ></i>
                  {activeTooltip === 'icon-home' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Home</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <i
                    className="ri-settings-3-line fs-24 text-secondary"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveTooltip('icon-settings')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  ></i>
                  {activeTooltip === 'icon-settings' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Settings</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <i
                    className="ri-notification-3-line fs-24 text-warning"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveTooltip('icon-notifications')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  ></i>
                  {activeTooltip === 'icon-notifications' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Notifications</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <i
                    className="ri-user-line fs-24 text-success"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveTooltip('icon-user')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  ></i>
                  {activeTooltip === 'icon-user' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Profile</div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <i
                    className="ri-delete-bin-line fs-24 text-danger"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveTooltip('icon-delete')}
                    onMouseLeave={() => setActiveTooltip(null)}
                  ></i>
                  {activeTooltip === 'icon-delete' && (
                    <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px' }}>
                      <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="tooltip-inner">Delete</div>
                    </div>
                  )}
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
              <h4 className="header-title">Form Input Tooltips</h4>
              <p className="text-muted mb-0">
                Use tooltips to provide helpful hints on form inputs.
              </p>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">
                    Username{' '}
                    <span className="position-relative d-inline-block">
                      <i
                        className="ri-question-line text-muted"
                        style={{ cursor: 'help' }}
                        onMouseEnter={() => setActiveTooltip('input-username')}
                        onMouseLeave={() => setActiveTooltip(null)}
                      ></i>
                      {activeTooltip === 'input-username' && (
                        <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px', whiteSpace: 'nowrap' }}>
                          <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                          <div className="tooltip-inner">Must be 3-20 characters long</div>
                        </div>
                      )}
                    </span>
                  </label>
                  <input type="text" className="form-control" placeholder="Enter username" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">
                    Email{' '}
                    <span className="position-relative d-inline-block">
                      <i
                        className="ri-question-line text-muted"
                        style={{ cursor: 'help' }}
                        onMouseEnter={() => setActiveTooltip('input-email')}
                        onMouseLeave={() => setActiveTooltip(null)}
                      ></i>
                      {activeTooltip === 'input-email' && (
                        <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px', whiteSpace: 'nowrap' }}>
                          <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                          <div className="tooltip-inner">We'll never share your email</div>
                        </div>
                      )}
                    </span>
                  </label>
                  <input type="email" className="form-control" placeholder="Enter email" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">
                    Password{' '}
                    <span className="position-relative d-inline-block">
                      <i
                        className="ri-question-line text-muted"
                        style={{ cursor: 'help' }}
                        onMouseEnter={() => setActiveTooltip('input-password')}
                        onMouseLeave={() => setActiveTooltip(null)}
                      ></i>
                      {activeTooltip === 'input-password' && (
                        <div className="tooltip bs-tooltip-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '5px', whiteSpace: 'nowrap' }}>
                          <div className="tooltip-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                          <div className="tooltip-inner">Min 8 chars, include numbers</div>
                        </div>
                      )}
                    </span>
                  </label>
                  <input type="password" className="form-control" placeholder="Enter password" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tooltips;
