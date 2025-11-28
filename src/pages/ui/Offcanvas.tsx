import React, { useState } from 'react';

const Offcanvas: React.FC = () => {
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);
  const [showScrollable, setShowScrollable] = useState(false);
  const [showBackdrop, setShowBackdrop] = useState(false);

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Offcanvas Components</h4>
              <p className="text-muted mb-0">
                Build hidden sidebars into your project. Buttons or anchors are used as triggers.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setShowStart(true)}
                >
                  Toggle Start Offcanvas
                </button>
              </div>

              {showStart && (
                <>
                  <div className="offcanvas-backdrop fade show" onClick={() => setShowStart(false)}></div>
                  <div className="offcanvas offcanvas-start show" tabIndex={-1} style={{ visibility: 'visible' }}>
                    <div className="offcanvas-header">
                      <h5 className="offcanvas-title">Offcanvas</h5>
                      <button type="button" className="btn-close" onClick={() => setShowStart(false)}></button>
                    </div>
                    <div className="offcanvas-body">
                      <p>Some text as placeholder. In real life you can have the elements you have chosen.</p>
                      <div className="dropdown mt-3">
                        <button className="btn btn-secondary dropdown-toggle" type="button">
                          Dropdown button
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Placement Options</h4>
              <p className="text-muted mb-0">
                Offcanvas can appear from different directions: start, end, top, or bottom.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button className="btn btn-primary" onClick={() => setShowStart(true)}>
                  <i className="ri-arrow-left-line me-1"></i> Start
                </button>
                <button className="btn btn-success" onClick={() => setShowEnd(true)}>
                  End <i className="ri-arrow-right-line ms-1"></i>
                </button>
                <button className="btn btn-info" onClick={() => setShowTop(true)}>
                  <i className="ri-arrow-up-line me-1"></i> Top
                </button>
                <button className="btn btn-warning" onClick={() => setShowBottom(true)}>
                  <i className="ri-arrow-down-line me-1"></i> Bottom
                </button>
              </div>

              {showEnd && (
                <>
                  <div className="offcanvas-backdrop fade show" onClick={() => setShowEnd(false)}></div>
                  <div className="offcanvas offcanvas-end show" tabIndex={-1} style={{ visibility: 'visible' }}>
                    <div className="offcanvas-header">
                      <h5 className="offcanvas-title">Offcanvas End</h5>
                      <button type="button" className="btn-close" onClick={() => setShowEnd(false)}></button>
                    </div>
                    <div className="offcanvas-body">
                      <p>This offcanvas appears from the right side of the screen.</p>
                    </div>
                  </div>
                </>
              )}

              {showTop && (
                <>
                  <div className="offcanvas-backdrop fade show" onClick={() => setShowTop(false)}></div>
                  <div className="offcanvas offcanvas-top show" tabIndex={-1} style={{ visibility: 'visible', height: '200px' }}>
                    <div className="offcanvas-header">
                      <h5 className="offcanvas-title">Offcanvas Top</h5>
                      <button type="button" className="btn-close" onClick={() => setShowTop(false)}></button>
                    </div>
                    <div className="offcanvas-body">
                      <p>This offcanvas appears from the top of the screen.</p>
                    </div>
                  </div>
                </>
              )}

              {showBottom && (
                <>
                  <div className="offcanvas-backdrop fade show" onClick={() => setShowBottom(false)}></div>
                  <div className="offcanvas offcanvas-bottom show" tabIndex={-1} style={{ visibility: 'visible', height: '200px' }}>
                    <div className="offcanvas-header">
                      <h5 className="offcanvas-title">Offcanvas Bottom</h5>
                      <button type="button" className="btn-close" onClick={() => setShowBottom(false)}></button>
                    </div>
                    <div className="offcanvas-body">
                      <p>This offcanvas appears from the bottom of the screen.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Backdrop Options</h4>
              <p className="text-muted mb-0">
                Scrolling the body element is disabled when an offcanvas is visible.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button className="btn btn-primary" onClick={() => setShowScrollable(true)}>
                  Enable Body Scrolling
                </button>
                <button className="btn btn-secondary" onClick={() => setShowBackdrop(true)}>
                  Enable Backdrop (default)
                </button>
              </div>

              {showScrollable && (
                <div className="offcanvas offcanvas-start show" tabIndex={-1} style={{ visibility: 'visible' }}>
                  <div className="offcanvas-header">
                    <h5 className="offcanvas-title">Scrollable Body</h5>
                    <button type="button" className="btn-close" onClick={() => setShowScrollable(false)}></button>
                  </div>
                  <div className="offcanvas-body">
                    <p>Try scrolling the rest of the page to see this option in action. No backdrop is shown.</p>
                  </div>
                </div>
              )}

              {showBackdrop && (
                <>
                  <div className="offcanvas-backdrop fade show" onClick={() => setShowBackdrop(false)}></div>
                  <div className="offcanvas offcanvas-start show" tabIndex={-1} style={{ visibility: 'visible' }}>
                    <div className="offcanvas-header">
                      <h5 className="offcanvas-title">With Backdrop</h5>
                      <button type="button" className="btn-close" onClick={() => setShowBackdrop(false)}></button>
                    </div>
                    <div className="offcanvas-body">
                      <p>This offcanvas shows a backdrop behind it.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Offcanvas with Navigation</h4>
              <p className="text-muted mb-0">
                Example of using offcanvas for navigation menus.
              </p>
            </div>
            <div className="card-body">
              <div className="border p-3 rounded">
                <p className="mb-2"><strong>Navigation Demo</strong></p>
                <nav className="nav flex-column">
                  <a className="nav-link active" href="#">
                    <i className="ri-home-line me-2"></i> Home
                  </a>
                  <a className="nav-link" href="#">
                    <i className="ri-dashboard-line me-2"></i> Dashboard
                  </a>
                  <a className="nav-link" href="#">
                    <i className="ri-settings-line me-2"></i> Settings
                  </a>
                  <a className="nav-link" href="#">
                    <i className="ri-user-line me-2"></i> Profile
                  </a>
                  <a className="nav-link disabled" href="#">
                    <i className="ri-lock-line me-2"></i> Disabled
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Offcanvas;
