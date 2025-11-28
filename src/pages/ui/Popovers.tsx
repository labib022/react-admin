import React, { useState } from 'react';

const Popovers: React.FC = () => {
  const [activePopover, setActivePopover] = useState<string | null>(null);

  const togglePopover = (id: string) => {
    setActivePopover(activePopover === id ? null : id);
  };

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Popovers</h4>
              <p className="text-muted mb-0">
                Popovers rely on a third-party library Popper for positioning.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => togglePopover('default')}
                  >
                    Click to toggle popover
                  </button>
                  {activePopover === 'default' && (
                    <div className="popover bs-popover-bottom show" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '8px' }}>
                      <div className="popover-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <h3 className="popover-header">Popover title</h3>
                      <div className="popover-body">
                        And here's some amazing content. It's very engaging. Right?
                      </div>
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
              <h4 className="header-title">Dismiss on Click</h4>
              <p className="text-muted mb-0">
                Use the focus trigger to dismiss popovers on the user's next click.
              </p>
            </div>
            <div className="card-body">
              <div className="position-relative d-inline-block">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => togglePopover('dismiss')}
                >
                  Dismissible popover
                </button>
                {activePopover === 'dismiss' && (
                  <div className="popover bs-popover-end show" style={{ position: 'absolute', top: '50%', left: '100%', transform: 'translateY(-50%)', marginLeft: '8px' }}>
                    <div className="popover-arrow"></div>
                    <h3 className="popover-header">Dismissible</h3>
                    <div className="popover-body">
                      Click anywhere to dismiss this popover.
                    </div>
                  </div>
                )}
              </div>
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
                Set popovers to appear on top, right, bottom, or left of the trigger element.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => togglePopover('top')}
                  >
                    Popover on top
                  </button>
                  {activePopover === 'top' && (
                    <div className="popover bs-popover-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px' }}>
                      <div className="popover-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="popover-body">
                        Vivamus sagittis lacus vel augue laoreet rutrum faucibus.
                      </div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={() => togglePopover('right')}
                  >
                    Popover on right
                  </button>
                  {activePopover === 'right' && (
                    <div className="popover bs-popover-end show" style={{ position: 'absolute', top: '50%', left: '100%', transform: 'translateY(-50%)', marginLeft: '8px' }}>
                      <div className="popover-arrow"></div>
                      <div className="popover-body">
                        Vivamus sagittis lacus vel augue laoreet rutrum faucibus.
                      </div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={() => togglePopover('bottom')}
                  >
                    Popover on bottom
                  </button>
                  {activePopover === 'bottom' && (
                    <div className="popover bs-popover-bottom show" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '8px' }}>
                      <div className="popover-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                      <div className="popover-body">
                        Vivamus sagittis lacus vel augue laoreet rutrum faucibus.
                      </div>
                    </div>
                  )}
                </div>

                <div className="position-relative d-inline-block">
                  <button
                    type="button"
                    className="btn btn-warning"
                    onClick={() => togglePopover('left')}
                  >
                    Popover on left
                  </button>
                  {activePopover === 'left' && (
                    <div className="popover bs-popover-start show" style={{ position: 'absolute', top: '50%', right: '100%', transform: 'translateY(-50%)', marginRight: '8px' }}>
                      <div className="popover-arrow"></div>
                      <div className="popover-body">
                        Vivamus sagittis lacus vel augue laoreet rutrum faucibus.
                      </div>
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
              <h4 className="header-title">Custom Popovers</h4>
              <p className="text-muted mb-0">
                Customize popovers with custom content and styling.
              </p>
            </div>
            <div className="card-body">
              <div className="position-relative d-inline-block">
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => togglePopover('custom')}
                >
                  Custom popover
                </button>
                {activePopover === 'custom' && (
                  <div className="popover bs-popover-bottom show" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '8px', minWidth: '250px' }}>
                    <div className="popover-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                    <h3 className="popover-header bg-primary text-white">
                      <i className="ri-information-line me-1"></i> Custom Header
                    </h3>
                    <div className="popover-body">
                      <p>This is a custom styled popover with an icon in the header.</p>
                      <button className="btn btn-sm btn-primary">Learn More</button>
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
                Elements with the disabled attribute aren't interactive by default.
              </p>
            </div>
            <div className="card-body">
              <div className="position-relative d-inline-block">
                <span
                  className="d-inline-block"
                  tabIndex={0}
                  onMouseEnter={() => setActivePopover('disabled')}
                  onMouseLeave={() => setActivePopover(null)}
                >
                  <button className="btn btn-secondary" type="button" disabled>
                    Disabled button
                  </button>
                </span>
                {activePopover === 'disabled' && (
                  <div className="popover bs-popover-top show" style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px' }}>
                    <div className="popover-arrow" style={{ left: '50%', transform: 'translateX(-50%)' }}></div>
                    <div className="popover-body">
                      Disabled popover shown on hover
                    </div>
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

export default Popovers;
