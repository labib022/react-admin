import React, { useState } from 'react';

const Notifications: React.FC = () => {
  const [toasts, setToasts] = useState<{ id: number; variant: string; title: string; message: string }[]>([]);
  const [nextId, setNextId] = useState(1);

  const showToast = (variant: string, title: string, message: string) => {
    const newToast = { id: nextId, variant, title, message };
    setToasts([...toasts, newToast]);
    setNextId(nextId + 1);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 5000);
  };

  const dismissToast = (id: number) => {
    setToasts(toasts.filter((t) => t.id !== id));
  };

  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Basic Toast</h4>
              <p className="text-muted mb-0">
                Push notifications to your visitors with a toast.
              </p>
            </div>
            <div className="card-body">
              <div className="toast show" role="alert">
                <div className="toast-header">
                  <i className="ri-notification-3-line me-2 text-primary"></i>
                  <strong className="me-auto">Bootstrap</strong>
                  <small>11 mins ago</small>
                  <button type="button" className="btn-close"></button>
                </div>
                <div className="toast-body">
                  Hello, world! This is a toast message.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Translucent Toast</h4>
              <p className="text-muted mb-0">
                Toasts are slightly translucent to blend in with what's below them.
              </p>
            </div>
            <div className="card-body bg-secondary rounded">
              <div className="toast show" role="alert">
                <div className="toast-header">
                  <i className="ri-checkbox-circle-line me-2 text-success"></i>
                  <strong className="me-auto">Bootstrap</strong>
                  <small className="text-muted">just now</small>
                  <button type="button" className="btn-close"></button>
                </div>
                <div className="toast-body">
                  See? Just like this.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Stacking Toasts</h4>
              <p className="text-muted mb-0">
                You can stack toasts by wrapping them in a toast container.
              </p>
            </div>
            <div className="card-body">
              <div className="toast-container position-static">
                <div className="toast show" role="alert">
                  <div className="toast-header">
                    <i className="ri-information-line me-2 text-info"></i>
                    <strong className="me-auto">Bootstrap</strong>
                    <small className="text-muted">just now</small>
                    <button type="button" className="btn-close"></button>
                  </div>
                  <div className="toast-body">
                    See? Just like this.
                  </div>
                </div>

                <div className="toast show" role="alert">
                  <div className="toast-header">
                    <i className="ri-error-warning-line me-2 text-warning"></i>
                    <strong className="me-auto">Bootstrap</strong>
                    <small className="text-muted">2 seconds ago</small>
                    <button type="button" className="btn-close"></button>
                  </div>
                  <div className="toast-body">
                    Heads up, toasts will stack automatically
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Custom Content</h4>
              <p className="text-muted mb-0">
                Customize your toasts by removing sub-components or adding utilities.
              </p>
            </div>
            <div className="card-body">
              <div className="toast show align-items-center mb-3" role="alert">
                <div className="d-flex">
                  <div className="toast-body">
                    Hello, world! This is a toast message.
                  </div>
                  <button type="button" className="btn-close me-2 m-auto"></button>
                </div>
              </div>

              <div className="toast show align-items-center text-bg-primary border-0 mb-3" role="alert">
                <div className="d-flex">
                  <div className="toast-body">
                    Hello, world! This is a toast message.
                  </div>
                  <button type="button" className="btn-close btn-close-white me-2 m-auto"></button>
                </div>
              </div>

              <div className="toast show" role="alert">
                <div className="toast-body">
                  Hello, world! This is a toast message.
                  <div className="mt-2 pt-2 border-top">
                    <button type="button" className="btn btn-primary btn-sm">Take action</button>
                    <button type="button" className="btn btn-secondary btn-sm ms-2">Close</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Color Schemes</h4>
              <p className="text-muted mb-0">
                Use utility classes to create different color schemes.
              </p>
            </div>
            <div className="card-body">
              <div className="toast show align-items-center text-bg-success border-0 mb-3" role="alert">
                <div className="d-flex">
                  <div className="toast-body">
                    <i className="ri-check-line me-2"></i> Success! Your action was completed.
                  </div>
                  <button type="button" className="btn-close btn-close-white me-2 m-auto"></button>
                </div>
              </div>

              <div className="toast show align-items-center text-bg-danger border-0 mb-3" role="alert">
                <div className="d-flex">
                  <div className="toast-body">
                    <i className="ri-close-line me-2"></i> Error! Something went wrong.
                  </div>
                  <button type="button" className="btn-close btn-close-white me-2 m-auto"></button>
                </div>
              </div>

              <div className="toast show align-items-center text-bg-warning border-0 mb-3" role="alert">
                <div className="d-flex">
                  <div className="toast-body">
                    <i className="ri-error-warning-line me-2"></i> Warning! Please check your input.
                  </div>
                  <button type="button" className="btn-close me-2 m-auto"></button>
                </div>
              </div>

              <div className="toast show align-items-center text-bg-info border-0" role="alert">
                <div className="d-flex">
                  <div className="toast-body">
                    <i className="ri-information-line me-2"></i> Info! Here's some information.
                  </div>
                  <button type="button" className="btn-close btn-close-white me-2 m-auto"></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Live Demo</h4>
              <p className="text-muted mb-0">
                Click the buttons below to show toasts dynamically.
              </p>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-primary"
                  onClick={() => showToast('primary', 'Primary', 'This is a primary toast notification.')}
                >
                  Primary Toast
                </button>
                <button
                  className="btn btn-success"
                  onClick={() => showToast('success', 'Success', 'Your action was successful!')}
                >
                  Success Toast
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => showToast('danger', 'Error', 'Something went wrong!')}
                >
                  Error Toast
                </button>
                <button
                  className="btn btn-warning"
                  onClick={() => showToast('warning', 'Warning', 'Please be careful!')}
                >
                  Warning Toast
                </button>
              </div>

              {/* Toast Container */}
              <div className="toast-container position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1100 }}>
                {toasts.map((toast) => (
                  <div
                    key={toast.id}
                    className={`toast show align-items-center text-bg-${toast.variant} border-0`}
                    role="alert"
                  >
                    <div className="d-flex">
                      <div className="toast-body">
                        <strong>{toast.title}</strong>: {toast.message}
                      </div>
                      <button
                        type="button"
                        className="btn-close btn-close-white me-2 m-auto"
                        onClick={() => dismissToast(toast.id)}
                      ></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Notifications;
