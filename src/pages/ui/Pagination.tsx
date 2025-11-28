import React, { useState } from 'react';

const Pagination: React.FC = () => {
  const [activePage, setActivePage] = useState(1);
  const totalPages = 5;

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Pagination</h4>
              <p className="text-muted mb-0">
                Simple pagination inspired by Rdio, great for apps and search results.
              </p>
            </div>
            <div className="card-body">
              <nav>
                <ul className="pagination">
                  <li className="page-item"><a className="page-link" href="#">Previous</a></li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                  <li className="page-item"><a className="page-link" href="#">Next</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">With Icons</h4>
              <p className="text-muted mb-0">
                Use icons for previous and next indicators.
              </p>
            </div>
            <div className="card-body">
              <nav>
                <ul className="pagination">
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Previous">
                      <i className="ri-arrow-left-s-line"></i>
                    </a>
                  </li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Next">
                      <i className="ri-arrow-right-s-line"></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Disabled and Active States</h4>
              <p className="text-muted mb-0">
                Pagination links are customizable for different circumstances.
              </p>
            </div>
            <div className="card-body">
              <nav>
                <ul className="pagination">
                  <li className="page-item disabled">
                    <a className="page-link" href="#">Previous</a>
                  </li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item active" aria-current="page">
                    <a className="page-link" href="#">2</a>
                  </li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                  <li className="page-item">
                    <a className="page-link" href="#">Next</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Sizing</h4>
              <p className="text-muted mb-0">
                Add <code>.pagination-lg</code> or <code>.pagination-sm</code> for sizes.
              </p>
            </div>
            <div className="card-body">
              <nav className="mb-3">
                <ul className="pagination pagination-lg">
                  <li className="page-item active"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                </ul>
              </nav>
              <nav className="mb-3">
                <ul className="pagination">
                  <li className="page-item active"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                </ul>
              </nav>
              <nav>
                <ul className="pagination pagination-sm mb-0">
                  <li className="page-item active"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">3</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Alignment</h4>
              <p className="text-muted mb-0">
                Change the alignment of pagination components with flexbox utilities.
              </p>
            </div>
            <div className="card-body">
              <nav className="mb-3">
                <ul className="pagination justify-content-start">
                  <li className="page-item disabled"><a className="page-link" href="#">Previous</a></li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">Next</a></li>
                </ul>
              </nav>
              <nav className="mb-3">
                <ul className="pagination justify-content-center">
                  <li className="page-item disabled"><a className="page-link" href="#">Previous</a></li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">Next</a></li>
                </ul>
              </nav>
              <nav>
                <ul className="pagination justify-content-end mb-0">
                  <li className="page-item disabled"><a className="page-link" href="#">Previous</a></li>
                  <li className="page-item"><a className="page-link" href="#">1</a></li>
                  <li className="page-item"><a className="page-link" href="#">2</a></li>
                  <li className="page-item"><a className="page-link" href="#">Next</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Interactive Pagination</h4>
              <p className="text-muted mb-0">
                Click to navigate between pages.
              </p>
            </div>
            <div className="card-body">
              <p className="mb-3">Current Page: <strong>{activePage}</strong></p>
              <nav>
                <ul className="pagination">
                  <li className={`page-item ${activePage === 1 ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => setActivePage(Math.max(1, activePage - 1))}
                    >
                      <i className="ri-arrow-left-s-line"></i>
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${activePage === i + 1 ? 'active' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setActivePage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${activePage === totalPages ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => setActivePage(Math.min(totalPages, activePage + 1))}
                    >
                      <i className="ri-arrow-right-s-line"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Rounded Pagination</h4>
              <p className="text-muted mb-0">
                Add <code>.pagination-rounded</code> for rounded page items.
              </p>
            </div>
            <div className="card-body">
              <nav>
                <ul className="pagination">
                  <li className="page-item">
                    <a className="page-link rounded-circle me-1" href="#">
                      <i className="ri-arrow-left-s-line"></i>
                    </a>
                  </li>
                  <li className="page-item"><a className="page-link rounded-circle me-1" href="#">1</a></li>
                  <li className="page-item active"><a className="page-link rounded-circle me-1" href="#">2</a></li>
                  <li className="page-item"><a className="page-link rounded-circle me-1" href="#">3</a></li>
                  <li className="page-item"><a className="page-link rounded-circle me-1" href="#">4</a></li>
                  <li className="page-item"><a className="page-link rounded-circle me-1" href="#">5</a></li>
                  <li className="page-item">
                    <a className="page-link rounded-circle" href="#">
                      <i className="ri-arrow-right-s-line"></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pagination;
