import React from 'react';

const ThemeCustomizer: React.FC = () => {
  return (
    <div className="offcanvas offcanvas-end" tabIndex={-1} id="theme-settings-offcanvas">
      <div className="d-flex align-items-center gap-2 px-3 py-3 offcanvas-header border-bottom border-dashed">
        <h5 className="flex-grow-1 fs-16 fw-bold mb-0">Theme Settings</h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>

      <div className="offcanvas-body p-0 h-100" data-simplebar>
        {/* Color Scheme */}
        <div className="p-3 border-bottom border-dashed">
          <h5 className="mb-3 fs-13 text-uppercase fw-bold">Color Scheme</h5>
          <div className="row">
            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-bs-theme"
                  id="layout-color-light"
                  value="light"
                />
                <label
                  className="form-check-label p-3 w-100 d-flex justify-content-center align-items-center"
                  htmlFor="layout-color-light"
                >
                  <i className="solar-sun-bold-duotone fs-32 text-muted"></i>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Light</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-bs-theme"
                  id="layout-color-dark"
                  value="dark"
                />
                <label
                  className="form-check-label p-3 w-100 d-flex justify-content-center align-items-center"
                  htmlFor="layout-color-dark"
                >
                  <i className="solar-cloud-sun-2-bold-duotone fs-32 text-muted"></i>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Dark</h5>
            </div>
          </div>
        </div>

        {/* Layout Mode */}
        <div className="p-3 border-bottom border-dashed sidebarMode">
          <h5 className="mb-3 fs-13 text-uppercase fw-bold">Layout Mode</h5>
          <div className="row">
            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-layout-mode"
                  id="layout-mode-fluid"
                  value="fluid"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="layout-mode-fluid">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                          <span className="bg-light d-block p-1 mt-auto"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Fluid</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-layout-mode"
                  id="layout-mode-boxed"
                  value="boxed"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="layout-mode-boxed">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column pe-2">
                          <span className="bg-light d-block p-1"></span>
                          <span className="bg-light d-block p-1 mt-auto"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Boxed</h5>
            </div>
          </div>
        </div>

        {/* Topbar Color */}
        <div className="p-3 border-bottom border-dashed">
          <h5 className="mb-3 fs-13 text-uppercase fw-bold">Topbar Color</h5>
          <div className="row">
            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-topbar-color"
                  id="topbar-color-light"
                  value="light"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="topbar-color-light">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Light</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-topbar-color"
                  id="topbar-color-dark"
                  value="dark"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="topbar-color-dark">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-dark d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Dark</h5>
            </div>
          </div>
        </div>

        {/* Menu Color */}
        <div className="p-3 border-bottom border-dashed sidebarMode">
          <h5 className="mb-3 fs-13 text-uppercase fw-bold">Menu Color</h5>
          <div className="row">
            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-menu-color"
                  id="leftbar-color-light"
                  value="light"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="leftbar-color-light">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Light</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-menu-color"
                  id="leftbar-color-dark"
                  value="dark"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="leftbar-color-dark">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-dark d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-light border-opacity-10 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-light border-opacity-10 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-light border-opacity-10 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-light border-opacity-10 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Dark</h5>
            </div>
          </div>
        </div>

        {/* Sidebar Size */}
        <div className="p-3 border-bottom border-dashed">
          <h5 className="mb-3 fs-13 text-uppercase fw-bold">Sidebar Size</h5>
          <div className="row">
            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-sidenav-size"
                  id="leftbar-size-default"
                  value="default"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="leftbar-size-default">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Default</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-sidenav-size"
                  id="leftbar-size-condensed"
                  value="condensed"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="leftbar-size-condensed">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Condensed</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-sidenav-size"
                  id="leftbar-size-full"
                  value="full"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="leftbar-size-full">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1 px-2">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Hidden</h5>
            </div>

            <div className="col-4">
              <div className="form-check card-radio">
                <input
                  className="form-check-input"
                  type="radio"
                  name="data-sidenav-size"
                  id="leftbar-size-sm-hover"
                  value="sm-hover"
                />
                <label className="form-check-label p-0 avatar-xl w-100" htmlFor="leftbar-size-sm-hover">
                  <div>
                    <span className="d-flex h-100">
                      <span className="flex-shrink-0">
                        <span className="bg-light d-flex h-100 border-end flex-column p-1">
                          <span className="d-block p-1 bg-dark-lighten rounded mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                          <span className="d-block border border-3 border-secondary border-opacity-25 rounded w-100 mb-1"></span>
                        </span>
                      </span>
                      <span className="flex-grow-1">
                        <span className="d-flex h-100 flex-column">
                          <span className="bg-light d-block p-1"></span>
                        </span>
                      </span>
                    </span>
                  </div>
                </label>
              </div>
              <h5 className="fs-14 text-center text-muted mt-2">Hover</h5>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="p-3">
          <div className="d-grid">
            <button className="btn btn-primary" id="reset-layout">Reset to Default</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomizer;
