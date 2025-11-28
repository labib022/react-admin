import React from 'react';

const Progress: React.FC = () => {
  const variants = ['primary', 'success', 'info', 'warning', 'danger'];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Progress</h4>
              <p className="text-muted mb-0">
                Progress components are built with two HTML elements, CSS to set the width.
              </p>
            </div>
            <div className="card-body">
              <div className="progress mb-3">
                <div className="progress-bar" role="progressbar" style={{ width: '0%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar" role="progressbar" style={{ width: '25%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar" role="progressbar" style={{ width: '50%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar" role="progressbar" style={{ width: '75%' }}></div>
              </div>
              <div className="progress">
                <div className="progress-bar" role="progressbar" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Progress with Labels</h4>
              <p className="text-muted mb-0">
                Add labels to your progress bars by placing text within the progress-bar.
              </p>
            </div>
            <div className="card-body">
              <div className="progress mb-3" style={{ height: '20px' }}>
                <div className="progress-bar" role="progressbar" style={{ width: '25%' }}>25%</div>
              </div>
              <div className="progress mb-3" style={{ height: '20px' }}>
                <div className="progress-bar bg-success" role="progressbar" style={{ width: '50%' }}>50%</div>
              </div>
              <div className="progress mb-3" style={{ height: '20px' }}>
                <div className="progress-bar bg-info" role="progressbar" style={{ width: '75%' }}>75%</div>
              </div>
              <div className="progress" style={{ height: '20px' }}>
                <div className="progress-bar bg-danger" role="progressbar" style={{ width: '100%' }}>100%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Colored Progress Bars</h4>
              <p className="text-muted mb-0">
                Use background utility classes to change the appearance of progress bars.
              </p>
            </div>
            <div className="card-body">
              {variants.map((variant, index) => (
                <div key={variant} className={`progress ${index < variants.length - 1 ? 'mb-3' : ''}`}>
                  <div
                    className={`progress-bar bg-${variant}`}
                    role="progressbar"
                    style={{ width: `${(index + 1) * 20}%` }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Multiple Bars</h4>
              <p className="text-muted mb-0">
                Include multiple progress bars in a progress component if you need.
              </p>
            </div>
            <div className="card-body">
              <div className="progress mb-3">
                <div className="progress-bar" role="progressbar" style={{ width: '15%' }}></div>
                <div className="progress-bar bg-success" role="progressbar" style={{ width: '30%' }}></div>
                <div className="progress-bar bg-info" role="progressbar" style={{ width: '20%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar bg-danger" role="progressbar" style={{ width: '25%' }}></div>
                <div className="progress-bar bg-warning" role="progressbar" style={{ width: '35%' }}></div>
                <div className="progress-bar bg-success" role="progressbar" style={{ width: '25%' }}></div>
              </div>
              <div className="progress">
                <div className="progress-bar bg-primary" role="progressbar" style={{ width: '40%' }}></div>
                <div className="progress-bar bg-secondary" role="progressbar" style={{ width: '30%' }}></div>
                <div className="progress-bar bg-dark" role="progressbar" style={{ width: '20%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Striped Progress</h4>
              <p className="text-muted mb-0">
                Add <code>.progress-bar-striped</code> to any progress bar for a striped effect.
              </p>
            </div>
            <div className="card-body">
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped" role="progressbar" style={{ width: '25%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped bg-success" role="progressbar" style={{ width: '40%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped bg-info" role="progressbar" style={{ width: '60%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped bg-warning" role="progressbar" style={{ width: '80%' }}></div>
              </div>
              <div className="progress">
                <div className="progress-bar progress-bar-striped bg-danger" role="progressbar" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Animated Stripes</h4>
              <p className="text-muted mb-0">
                Add <code>.progress-bar-animated</code> for an animated striped effect.
              </p>
            </div>
            <div className="card-body">
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" style={{ width: '25%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped progress-bar-animated bg-success" role="progressbar" style={{ width: '50%' }}></div>
              </div>
              <div className="progress mb-3">
                <div className="progress-bar progress-bar-striped progress-bar-animated bg-info" role="progressbar" style={{ width: '75%' }}></div>
              </div>
              <div className="progress">
                <div className="progress-bar progress-bar-striped progress-bar-animated bg-danger" role="progressbar" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Different Heights</h4>
              <p className="text-muted mb-0">
                Set a height value on the outer <code>.progress</code> container.
              </p>
            </div>
            <div className="card-body">
              <div className="progress mb-3" style={{ height: '2px' }}>
                <div className="progress-bar" role="progressbar" style={{ width: '25%' }}></div>
              </div>
              <div className="progress mb-3" style={{ height: '5px' }}>
                <div className="progress-bar bg-success" role="progressbar" style={{ width: '50%' }}></div>
              </div>
              <div className="progress mb-3" style={{ height: '10px' }}>
                <div className="progress-bar bg-info" role="progressbar" style={{ width: '75%' }}></div>
              </div>
              <div className="progress mb-3" style={{ height: '20px' }}>
                <div className="progress-bar bg-warning" role="progressbar" style={{ width: '85%' }}></div>
              </div>
              <div className="progress" style={{ height: '30px' }}>
                <div className="progress-bar bg-danger" role="progressbar" style={{ width: '100%' }}>100%</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Progress with Content</h4>
              <p className="text-muted mb-0">
                Custom styled progress bars with additional content.
              </p>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span>Downloads</span>
                  <span>75%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-primary" role="progressbar" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span>Storage</span>
                  <span>50%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-success" role="progressbar" style={{ width: '50%' }}></div>
                </div>
              </div>
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span>Bandwidth</span>
                  <span>90%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-danger" role="progressbar" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-between mb-1">
                  <span>CPU Usage</span>
                  <span>35%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-info" role="progressbar" style={{ width: '35%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Progress;
