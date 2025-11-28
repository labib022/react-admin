import React, { useState } from 'react';

const Modals: React.FC = () => {
  const [showBasic, setShowBasic] = useState(false);
  const [showScrollable, setShowScrollable] = useState(false);
  const [showCentered, setShowCentered] = useState(false);
  const [showSm, setShowSm] = useState(false);
  const [showLg, setShowLg] = useState(false);
  const [showXl, setShowXl] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Basic Modal</h4>
              <p className="text-muted mb-0">
                Toggle a working modal demo by clicking the button below.
              </p>
            </div>
            <div className="card-body">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowBasic(true)}
              >
                Launch Demo Modal
              </button>

              {showBasic && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Modal title</h5>
                        <button type="button" className="btn-close" onClick={() => setShowBasic(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is a basic modal example. You can add any content here.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => setShowBasic(false)}>Close</button>
                        <button type="button" className="btn btn-primary">Save changes</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Vertically Centered</h4>
              <p className="text-muted mb-0">
                Add <code>.modal-dialog-centered</code> to vertically center the modal.
              </p>
            </div>
            <div className="card-body">
              <button
                type="button"
                className="btn btn-success"
                onClick={() => setShowCentered(true)}
              >
                Vertically Centered Modal
              </button>

              {showCentered && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Centered Modal</h5>
                        <button type="button" className="btn-close" onClick={() => setShowCentered(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is a vertically centered modal.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => setShowCentered(false)}>Close</button>
                        <button type="button" className="btn btn-primary">Save changes</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Scrollable Modal</h4>
              <p className="text-muted mb-0">
                Add <code>.modal-dialog-scrollable</code> to enable scrolling.
              </p>
            </div>
            <div className="card-body">
              <button
                type="button"
                className="btn btn-info"
                onClick={() => setShowScrollable(true)}
              >
                Scrollable Modal
              </button>

              {showScrollable && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-dialog-scrollable">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Scrollable Modal</h5>
                        <button type="button" className="btn-close" onClick={() => setShowScrollable(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is some placeholder content to show the scrolling behavior for modals.</p>
                        {[...Array(10)].map((_, i) => (
                          <p key={i}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                            exercitation ullamco laboris.
                          </p>
                        ))}
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => setShowScrollable(false)}>Close</button>
                        <button type="button" className="btn btn-primary">Save changes</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Fullscreen Modal</h4>
              <p className="text-muted mb-0">
                Add <code>.modal-fullscreen</code> to make the modal fullscreen.
              </p>
            </div>
            <div className="card-body">
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => setShowFullscreen(true)}
              >
                Fullscreen Modal
              </button>

              {showFullscreen && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-fullscreen">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Fullscreen Modal</h5>
                        <button type="button" className="btn-close" onClick={() => setShowFullscreen(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is a fullscreen modal that covers the entire viewport.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => setShowFullscreen(false)}>Close</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Optional Sizes</h4>
              <p className="text-muted mb-0">
                Modals have three optional sizes, available via modifier classes.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => setShowSm(true)}
                >
                  Small Modal
                </button>
                <button
                  type="button"
                  className="btn btn-outline-success"
                  onClick={() => setShowLg(true)}
                >
                  Large Modal
                </button>
                <button
                  type="button"
                  className="btn btn-outline-info"
                  onClick={() => setShowXl(true)}
                >
                  Extra Large Modal
                </button>
              </div>

              {showSm && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-sm">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Small Modal</h5>
                        <button type="button" className="btn-close" onClick={() => setShowSm(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is a small modal.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowSm(false)}>Close</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showLg && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Large Modal</h5>
                        <button type="button" className="btn-close" onClick={() => setShowLg(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is a large modal with more space for content.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => setShowLg(false)}>Close</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {showXl && (
                <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-xl">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Extra Large Modal</h5>
                        <button type="button" className="btn-close" onClick={() => setShowXl(false)}></button>
                      </div>
                      <div className="modal-body">
                        <p>This is an extra large modal with maximum space for content.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={() => setShowXl(false)}>Close</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modals;
