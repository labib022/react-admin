import React from 'react';

const Buttons: React.FC = () => {
  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];
  const sizes = ['btn-lg', '', 'btn-sm'];

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Default Buttons</h4>
              <p className="text-muted mb-0">
                Use the button classes on an <code>&lt;a&gt;</code>, <code>&lt;button&gt;</code>, or <code>&lt;input&gt;</code> element.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <button key={variant} type="button" className={`btn btn-${variant}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Outline Buttons</h4>
              <p className="text-muted mb-0">
                Replace the default modifier classes with the <code>.btn-outline-*</code> ones.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <button key={variant} type="button" className={`btn btn-outline-${variant}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Soft Buttons</h4>
              <p className="text-muted mb-0">
                Use <code>.btn-soft-*</code> for soft buttons.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <button key={variant} type="button" className={`btn btn-soft-${variant}`}>
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Button Sizes</h4>
              <p className="text-muted mb-0">
                Add <code>.btn-lg</code>, <code>.btn-sm</code> for additional sizes.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-center gap-2">
                {sizes.map((size, index) => (
                  <button key={index} type="button" className={`btn btn-primary ${size}`}>
                    {size === 'btn-lg' ? 'Large' : size === 'btn-sm' ? 'Small' : 'Default'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Button with Icons</h4>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button type="button" className="btn btn-primary">
                  <i className="ri-heart-line me-1"></i> Like
                </button>
                <button type="button" className="btn btn-success">
                  <i className="ri-check-line me-1"></i> Approve
                </button>
                <button type="button" className="btn btn-danger">
                  <i className="ri-delete-bin-line me-1"></i> Delete
                </button>
                <button type="button" className="btn btn-warning">
                  <i className="ri-edit-line me-1"></i> Edit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Button Group</h4>
            </div>
            <div className="card-body">
              <div className="btn-group" role="group">
                <button type="button" className="btn btn-primary">Left</button>
                <button type="button" className="btn btn-primary">Middle</button>
                <button type="button" className="btn btn-primary">Right</button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Block Buttons</h4>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <button className="btn btn-primary" type="button">Block Button</button>
                <button className="btn btn-secondary" type="button">Block Button</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Buttons;
