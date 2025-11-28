import React from 'react';

const Avatars: React.FC = () => {
  const sizes = [
    { class: 'avatar-xs', label: 'Extra Small' },
    { class: 'avatar-sm', label: 'Small' },
    { class: 'avatar-md', label: 'Medium' },
    { class: 'avatar-lg', label: 'Large' },
    { class: 'avatar-xl', label: 'Extra Large' },
  ];

  const variants = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'dark'];

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Sizing - Images</h4>
              <p className="text-muted mb-0">
                Create and group avatars of different sizes using various sizing classes.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-end gap-3">
                {sizes.map((size, index) => (
                  <div key={size.class} className="text-center">
                    <img
                      src={`/images/users/avatar-${index + 1}.svg`}
                      alt="avatar"
                      className={`${size.class} rounded`}
                    />
                    <p className="mb-0 mt-2 text-muted">{size.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Rounded Circle</h4>
              <p className="text-muted mb-0">
                Use <code>.rounded-circle</code> for a fully rounded avatar.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-end gap-3">
                {sizes.map((size, index) => (
                  <div key={size.class} className="text-center">
                    <img
                      src={`/images/users/avatar-${index + 1}.svg`}
                      alt="avatar"
                      className={`${size.class} rounded-circle`}
                    />
                    <p className="mb-0 mt-2 text-muted">{size.label}</p>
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
              <h4 className="header-title">Initials Avatars</h4>
              <p className="text-muted mb-0">
                Avatar with initials instead of images.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-end gap-3">
                {variants.map((variant) => (
                  <div key={variant} className={`avatar-md`}>
                    <span className={`avatar-title bg-${variant} rounded-circle fs-18`}>
                      {variant.charAt(0).toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Soft Avatars</h4>
              <p className="text-muted mb-0">
                Soft background color avatars.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-end gap-3">
                {variants.map((variant) => (
                  <div key={variant} className={`avatar-md`}>
                    <span className={`avatar-title bg-${variant}-subtle text-${variant} rounded-circle fs-18`}>
                      {variant.charAt(0).toUpperCase()}
                    </span>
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
              <h4 className="header-title">Avatar with Status</h4>
              <p className="text-muted mb-0">
                Avatar with online/offline status indicator.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <div className="position-relative">
                  <img
                    src="/images/users/avatar-1.svg"
                    alt="avatar"
                    className="avatar-md rounded-circle"
                  />
                  <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-light rounded-circle"></span>
                </div>
                <div className="position-relative">
                  <img
                    src="/images/users/avatar-2.svg"
                    alt="avatar"
                    className="avatar-md rounded-circle"
                  />
                  <span className="position-absolute bottom-0 end-0 p-1 bg-danger border border-light rounded-circle"></span>
                </div>
                <div className="position-relative">
                  <img
                    src="/images/users/avatar-3.svg"
                    alt="avatar"
                    className="avatar-md rounded-circle"
                  />
                  <span className="position-absolute bottom-0 end-0 p-1 bg-warning border border-light rounded-circle"></span>
                </div>
                <div className="position-relative">
                  <img
                    src="/images/users/avatar-4.svg"
                    alt="avatar"
                    className="avatar-md rounded-circle"
                  />
                  <span className="position-absolute bottom-0 end-0 p-1 bg-secondary border border-light rounded-circle"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Avatar Groups</h4>
              <p className="text-muted mb-0">
                Group multiple avatars together with overlap effect.
              </p>
            </div>
            <div className="card-body">
              <div className="avatar-group">
                <div className="avatar-group-item">
                  <img src="/images/users/avatar-1.svg" alt="" className="rounded-circle avatar-sm" />
                </div>
                <div className="avatar-group-item">
                  <img src="/images/users/avatar-2.svg" alt="" className="rounded-circle avatar-sm" />
                </div>
                <div className="avatar-group-item">
                  <img src="/images/users/avatar-3.svg" alt="" className="rounded-circle avatar-sm" />
                </div>
                <div className="avatar-group-item">
                  <img src="/images/users/avatar-4.svg" alt="" className="rounded-circle avatar-sm" />
                </div>
                <div className="avatar-group-item">
                  <div className="avatar-sm">
                    <span className="avatar-title rounded-circle bg-primary">+5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Avatars;
