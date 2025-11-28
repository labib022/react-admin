import React from 'react';

const Grid: React.FC = () => {
  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Grid Options</h4>
              <p className="text-muted mb-0">
                See how aspects of the Bootstrap grid system work across multiple devices.
              </p>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered table-striped mb-0">
                  <thead>
                    <tr>
                      <th></th>
                      <th className="text-center">Extra small<br /><small>&lt;576px</small></th>
                      <th className="text-center">Small<br /><small>≥576px</small></th>
                      <th className="text-center">Medium<br /><small>≥768px</small></th>
                      <th className="text-center">Large<br /><small>≥992px</small></th>
                      <th className="text-center">X-Large<br /><small>≥1200px</small></th>
                      <th className="text-center">XX-Large<br /><small>≥1400px</small></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Class prefix</th>
                      <td><code>.col-</code></td>
                      <td><code>.col-sm-</code></td>
                      <td><code>.col-md-</code></td>
                      <td><code>.col-lg-</code></td>
                      <td><code>.col-xl-</code></td>
                      <td><code>.col-xxl-</code></td>
                    </tr>
                    <tr>
                      <th># of columns</th>
                      <td colSpan={6} className="text-center">12</td>
                    </tr>
                    <tr>
                      <th>Gutter width</th>
                      <td colSpan={6} className="text-center">1.5rem (.75rem on left and right)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Equal Width Columns</h4>
              <p className="text-muted mb-0">
                Use any number of columns and they'll automatically be equal width.
              </p>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col">
                  <div className="bg-primary text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col">
                  <div className="bg-primary text-white p-2 text-center rounded">.col</div>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col">
                  <div className="bg-success text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col">
                  <div className="bg-success text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col">
                  <div className="bg-success text-white p-2 text-center rounded">.col</div>
                </div>
              </div>
              <div className="row">
                <div className="col">
                  <div className="bg-info text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col">
                  <div className="bg-info text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col">
                  <div className="bg-info text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col">
                  <div className="bg-info text-white p-2 text-center rounded">.col</div>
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
              <h4 className="header-title">Setting One Column Width</h4>
              <p className="text-muted mb-0">
                Set the width of one column and have the sibling columns automatically resize.
              </p>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col">
                  <div className="bg-secondary text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col-6">
                  <div className="bg-primary text-white p-2 text-center rounded">.col-6</div>
                </div>
                <div className="col">
                  <div className="bg-secondary text-white p-2 text-center rounded">.col</div>
                </div>
              </div>
              <div className="row">
                <div className="col">
                  <div className="bg-secondary text-white p-2 text-center rounded">.col</div>
                </div>
                <div className="col-5">
                  <div className="bg-success text-white p-2 text-center rounded">.col-5</div>
                </div>
                <div className="col">
                  <div className="bg-secondary text-white p-2 text-center rounded">.col</div>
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
              <h4 className="header-title">All Breakpoints</h4>
              <p className="text-muted mb-0">
                Using a single set of <code>.col-*</code> classes, you can create a grid that starts stacked.
              </p>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-12">
                  <div className="bg-danger text-white p-2 text-center rounded">.col-12</div>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-6">
                  <div className="bg-warning text-dark p-2 text-center rounded">.col-6</div>
                </div>
                <div className="col-6">
                  <div className="bg-warning text-dark p-2 text-center rounded">.col-6</div>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-4">
                  <div className="bg-info text-white p-2 text-center rounded">.col-4</div>
                </div>
                <div className="col-4">
                  <div className="bg-info text-white p-2 text-center rounded">.col-4</div>
                </div>
                <div className="col-4">
                  <div className="bg-info text-white p-2 text-center rounded">.col-4</div>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-3">
                  <div className="bg-primary text-white p-2 text-center rounded">.col-3</div>
                </div>
                <div className="col-3">
                  <div className="bg-primary text-white p-2 text-center rounded">.col-3</div>
                </div>
                <div className="col-3">
                  <div className="bg-primary text-white p-2 text-center rounded">.col-3</div>
                </div>
                <div className="col-3">
                  <div className="bg-primary text-white p-2 text-center rounded">.col-3</div>
                </div>
              </div>
              <div className="row">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="col-1">
                    <div className="bg-success text-white p-2 text-center rounded">.col-1</div>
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
              <h4 className="header-title">Vertical Alignment</h4>
              <p className="text-muted mb-0">
                Use flexbox alignment utilities to vertically align columns.
              </p>
            </div>
            <div className="card-body">
              <div className="row align-items-start bg-light mb-3" style={{ height: '100px' }}>
                <div className="col">
                  <div className="bg-primary text-white p-2 text-center rounded">Top</div>
                </div>
                <div className="col">
                  <div className="bg-primary text-white p-2 text-center rounded">Top</div>
                </div>
              </div>
              <div className="row align-items-center bg-light mb-3" style={{ height: '100px' }}>
                <div className="col">
                  <div className="bg-success text-white p-2 text-center rounded">Center</div>
                </div>
                <div className="col">
                  <div className="bg-success text-white p-2 text-center rounded">Center</div>
                </div>
              </div>
              <div className="row align-items-end bg-light" style={{ height: '100px' }}>
                <div className="col">
                  <div className="bg-danger text-white p-2 text-center rounded">Bottom</div>
                </div>
                <div className="col">
                  <div className="bg-danger text-white p-2 text-center rounded">Bottom</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Horizontal Alignment</h4>
              <p className="text-muted mb-0">
                Use flexbox alignment utilities to horizontally align columns.
              </p>
            </div>
            <div className="card-body">
              <div className="row justify-content-start bg-light mb-3">
                <div className="col-4">
                  <div className="bg-primary text-white p-2 text-center rounded">Start</div>
                </div>
              </div>
              <div className="row justify-content-center bg-light mb-3">
                <div className="col-4">
                  <div className="bg-success text-white p-2 text-center rounded">Center</div>
                </div>
              </div>
              <div className="row justify-content-end bg-light mb-3">
                <div className="col-4">
                  <div className="bg-danger text-white p-2 text-center rounded">End</div>
                </div>
              </div>
              <div className="row justify-content-around bg-light mb-3">
                <div className="col-3">
                  <div className="bg-info text-white p-2 text-center rounded">Around</div>
                </div>
                <div className="col-3">
                  <div className="bg-info text-white p-2 text-center rounded">Around</div>
                </div>
              </div>
              <div className="row justify-content-between bg-light">
                <div className="col-3">
                  <div className="bg-warning text-dark p-2 text-center rounded">Between</div>
                </div>
                <div className="col-3">
                  <div className="bg-warning text-dark p-2 text-center rounded">Between</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Grid;
