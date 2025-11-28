import React from 'react';

const Breadcrumb: React.FC = () => {
  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Breadcrumb</h4>
              <p className="text-muted mb-0">
                Indicate the current page's location within a navigational hierarchy.
              </p>
            </div>
            <div className="card-body">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item active" aria-current="page">Home</li>
                </ol>
              </nav>

              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Library</li>
                </ol>
              </nav>

              <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item"><a href="#">Library</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Data</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Custom Dividers</h4>
              <p className="text-muted mb-0">
                Dividers are automatically added in CSS through <code>::before</code> and <code>content</code>.
              </p>
            </div>
            <div className="card-body">
              <nav style={{ '--bs-breadcrumb-divider': "'>'", } as React.CSSProperties} aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Library</li>
                </ol>
              </nav>

              <nav style={{ '--bs-breadcrumb-divider': "'→'", } as React.CSSProperties} aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item"><a href="#">Library</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Data</li>
                </ol>
              </nav>

              <nav style={{ '--bs-breadcrumb-divider': "'•'", } as React.CSSProperties} aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item"><a href="#">Library</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Data</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Breadcrumb with Icons</h4>
              <p className="text-muted mb-0">
                Add icons to breadcrumb items for enhanced visual hierarchy.
              </p>
            </div>
            <div className="card-body">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="#"><i className="ri-home-4-line"></i></a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">Library</li>
                </ol>
              </nav>

              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="#"><i className="ri-home-4-line me-1"></i> Home</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="#"><i className="ri-folder-line me-1"></i> Library</a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    <i className="ri-file-line me-1"></i> Data
                  </li>
                </ol>
              </nav>

              <nav aria-label="breadcrumb">
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <a href="#"><i className="ri-dashboard-line me-1"></i> Dashboard</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="#"><i className="ri-settings-3-line me-1"></i> Settings</a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    <i className="ri-user-line me-1"></i> Profile
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Colored Breadcrumb</h4>
              <p className="text-muted mb-0">
                Use background colors to style breadcrumbs differently.
              </p>
            </div>
            <div className="card-body">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb bg-primary bg-opacity-10 p-2 rounded">
                  <li className="breadcrumb-item"><a href="#" className="text-primary">Home</a></li>
                  <li className="breadcrumb-item"><a href="#" className="text-primary">Library</a></li>
                  <li className="breadcrumb-item active text-primary" aria-current="page">Data</li>
                </ol>
              </nav>

              <nav aria-label="breadcrumb">
                <ol className="breadcrumb bg-success bg-opacity-10 p-2 rounded">
                  <li className="breadcrumb-item"><a href="#" className="text-success">Home</a></li>
                  <li className="breadcrumb-item"><a href="#" className="text-success">Library</a></li>
                  <li className="breadcrumb-item active text-success" aria-current="page">Data</li>
                </ol>
              </nav>

              <nav aria-label="breadcrumb">
                <ol className="breadcrumb bg-danger bg-opacity-10 p-2 rounded mb-0">
                  <li className="breadcrumb-item"><a href="#" className="text-danger">Home</a></li>
                  <li className="breadcrumb-item"><a href="#" className="text-danger">Library</a></li>
                  <li className="breadcrumb-item active text-danger" aria-current="page">Data</li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Breadcrumb;
