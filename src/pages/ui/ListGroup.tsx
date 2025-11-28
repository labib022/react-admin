import React from 'react';

const ListGroup: React.FC = () => {
  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];

  return (
    <>
      <div className="row">
        <div className="col-xl-4">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Basic List Group</h4>
              <p className="text-muted mb-0">
                The most basic list group is an unordered list.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item">An item</li>
                <li className="list-group-item">A second item</li>
                <li className="list-group-item">A third item</li>
                <li className="list-group-item">A fourth item</li>
                <li className="list-group-item">And a fifth one</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-xl-4">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Active Items</h4>
              <p className="text-muted mb-0">
                Add <code>.active</code> to indicate the current active selection.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item active" aria-current="true">An active item</li>
                <li className="list-group-item">A second item</li>
                <li className="list-group-item">A third item</li>
                <li className="list-group-item">A fourth item</li>
                <li className="list-group-item">And a fifth one</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-xl-4">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Disabled Items</h4>
              <p className="text-muted mb-0">
                Add <code>.disabled</code> to make it appear disabled.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item disabled" aria-disabled="true">A disabled item</li>
                <li className="list-group-item">A second item</li>
                <li className="list-group-item">A third item</li>
                <li className="list-group-item">A fourth item</li>
                <li className="list-group-item">And a fifth one</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-4">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Links and Buttons</h4>
              <p className="text-muted mb-0">
                Create actionable list group items with hover, disabled, and active states.
              </p>
            </div>
            <div className="card-body">
              <div className="list-group">
                <a href="#" className="list-group-item list-group-item-action active" aria-current="true">
                  The current link item
                </a>
                <a href="#" className="list-group-item list-group-item-action">A second link item</a>
                <a href="#" className="list-group-item list-group-item-action">A third link item</a>
                <a href="#" className="list-group-item list-group-item-action">A fourth link item</a>
                <a href="#" className="list-group-item list-group-item-action disabled">A disabled link item</a>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-4">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Flush</h4>
              <p className="text-muted mb-0">
                Add <code>.list-group-flush</code> to remove some borders and rounded corners.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">An item</li>
                <li className="list-group-item">A second item</li>
                <li className="list-group-item">A third item</li>
                <li className="list-group-item">A fourth item</li>
                <li className="list-group-item">And a fifth one</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-xl-4">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Numbered</h4>
              <p className="text-muted mb-0">
                Add <code>.list-group-numbered</code> for numbered list group items.
              </p>
            </div>
            <div className="card-body">
              <ol className="list-group list-group-numbered">
                <li className="list-group-item">A list item</li>
                <li className="list-group-item">A list item</li>
                <li className="list-group-item">A list item</li>
                <li className="list-group-item">A list item</li>
                <li className="list-group-item">A list item</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Contextual Classes</h4>
              <p className="text-muted mb-0">
                Use contextual classes to style list items with colors.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group">
                {variants.map((variant) => (
                  <li key={variant} className={`list-group-item list-group-item-${variant}`}>
                    A simple {variant} list group item
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">With Badges</h4>
              <p className="text-muted mb-0">
                Add badges to any list group item to show unread counts, activity, and more.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Inbox
                  <span className="badge bg-primary rounded-pill">14</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Messages
                  <span className="badge bg-success rounded-pill">2</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Notifications
                  <span className="badge bg-danger rounded-pill">99+</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Tasks
                  <span className="badge bg-warning rounded-pill">8</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Completed
                  <span className="badge bg-info rounded-pill">24</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Custom Content</h4>
              <p className="text-muted mb-0">
                Add nearly any HTML within using flexbox utilities.
              </p>
            </div>
            <div className="card-body">
              <div className="list-group">
                <a href="#" className="list-group-item list-group-item-action active" aria-current="true">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">List group item heading</h5>
                    <small>3 days ago</small>
                  </div>
                  <p className="mb-1">Some placeholder content in a paragraph.</p>
                  <small>And some small print.</small>
                </a>
                <a href="#" className="list-group-item list-group-item-action">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">List group item heading</h5>
                    <small className="text-muted">3 days ago</small>
                  </div>
                  <p className="mb-1">Some placeholder content in a paragraph.</p>
                  <small className="text-muted">And some muted small print.</small>
                </a>
                <a href="#" className="list-group-item list-group-item-action">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">List group item heading</h5>
                    <small className="text-muted">3 days ago</small>
                  </div>
                  <p className="mb-1">Some placeholder content in a paragraph.</p>
                  <small className="text-muted">And some muted small print.</small>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Checkboxes and Radios</h4>
              <p className="text-muted mb-0">
                Use checkboxes and radios as list group items.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-group mb-3">
                <li className="list-group-item">
                  <input className="form-check-input me-2" type="checkbox" value="" id="check1" />
                  <label className="form-check-label" htmlFor="check1">First checkbox</label>
                </li>
                <li className="list-group-item">
                  <input className="form-check-input me-2" type="checkbox" value="" id="check2" />
                  <label className="form-check-label" htmlFor="check2">Second checkbox</label>
                </li>
                <li className="list-group-item">
                  <input className="form-check-input me-2" type="checkbox" value="" id="check3" />
                  <label className="form-check-label" htmlFor="check3">Third checkbox</label>
                </li>
              </ul>

              <ul className="list-group">
                <li className="list-group-item">
                  <input className="form-check-input me-2" type="radio" name="listGroupRadio" value="" id="radio1" defaultChecked />
                  <label className="form-check-label" htmlFor="radio1">First radio</label>
                </li>
                <li className="list-group-item">
                  <input className="form-check-input me-2" type="radio" name="listGroupRadio" value="" id="radio2" />
                  <label className="form-check-label" htmlFor="radio2">Second radio</label>
                </li>
                <li className="list-group-item">
                  <input className="form-check-input me-2" type="radio" name="listGroupRadio" value="" id="radio3" />
                  <label className="form-check-label" htmlFor="radio3">Third radio</label>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListGroup;
