import { useEffect } from 'react';

function ComingSoon() {
  useEffect(() => {
    // Load the coming-soon.js script for countdown timer functionality
    const script = document.createElement('script');
    script.src = '/js/pages/coming-soon.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="auth-bg d-flex min-vh-100 justify-content-center align-items-center">
      <div className="row g-0 justify-content-center w-100 m-xxl-5 px-xxl-4 m-3">
        <div className="col-xl-4 col-lg-5 col-md-6">
          <div className="card overflow-hidden text-center h-100 p-xxl-4 p-3 mb-0">
            <a href="index" className="auth-brand mb-3">
              <img src="/images/logo-dark.png" alt="dark logo" height="26" className="logo-dark" />
              <img src="/images/logo.png" alt="logo light" height="26" className="logo-light" />
            </a>

            <div>
              <h3 className="fw-semibold mb-2">Stay tunned, we're launching very soon</h3>
              <p className="text-muted mb-0">We're making the system more awesome.</p>
            </div>

            <div className="row text-center justify-content-center my-4 g-2">
              <div className="col-6 col-sm-4 col-md-3 col-lg">
                <div className="bg-body-secondary border border-primary-subtle border-dashed p-2 rounded">
                  <h3 id="days" className="fw-bold text-primary fs-35">00</h3>
                  <p className="fw-semibold fs-12 mb-0">Days</p>
                </div>
              </div>
              <div className="col-6 col-sm-4 col-md-3 col-lg">
                <div className="bg-body-secondary border border-primary-subtle border-dashed p-2 rounded">
                  <h3 id="hours" className="fw-bold text-primary fs-35">00</h3>
                  <p className="fw-semibold fs-12 mb-0">Hours</p>
                </div>
              </div>
              <div className="col-6 col-sm-4 col-md-3 col-lg">
                <div className="bg-body-secondary border border-primary-subtle border-dashed p-2 rounded">
                  <h3 id="minutes" className="fw-bold text-primary fs-35">00</h3>
                  <p className="fw-semibold fs-12 mb-0">Minutes</p>
                </div>
              </div>
              <div className="col-6 col-sm-4 col-md-3 col-lg">
                <div className="bg-body-secondary border border-primary-subtle border-dashed p-2 rounded">
                  <h3 id="seconds" className="fw-bold text-primary fs-35">00</h3>
                  <p className="fw-semibold fs-12 mb-0">Seconds</p>
                </div>
              </div>
            </div>


            <p className="mt-3 mb-0">
              <script>document.write(new Date().getFullYear())</script> &copy; Adminto - By <span className="fw-bold text-decoration-underline text-uppercase text-reset fs-12">Coderthemes</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ComingSoon;
