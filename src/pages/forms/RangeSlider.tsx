import { useEffect } from 'react';

const RangeSlider = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/vendor/nouislider/nouislider.min.css';
    document.head.appendChild(link);

    const script1 = document.createElement('script');
    script1.src = '/vendor/nouislider/nouislider.min.js';
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = '/vendor/wnumb/wNumb.min.js';
    script2.async = true;
    document.body.appendChild(script2);

    const script3 = document.createElement('script');
    script3.src = '/js/components/extended-range-slider.js';
    script3.async = true;
    document.body.appendChild(script3);

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script1);
      document.body.removeChild(script2);
      document.body.removeChild(script3);
    };
  }, []);

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Basic Range Slider</h4>
          </div>
          <div className="card-body">
            <div id="rangeslider_basic"></div>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Multi Elements Range</h4>
          </div>
          <div className="card-body">
            <div id="rangeslider_multielement"></div>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Value Range Slider</h4>
          </div>
          <div className="card-body">
            <div>
              <div id="nonlinear"></div>
              <div className="d-flex justify-content-between">
                <div className="example-val" id="lower-value"></div>
                <div className="example-val" id="upper-value"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card">
          <div className="card-header">
            <h4 className="card-title mb-0">Color Scheme</h4>
          </div>
          <div className="card-body">

            <div>
              <h5 className="fs-14">Primary</h5>
              <div id="slider-primary" data-slider-color="primary"></div>
            </div>

            <div className="mt-3">
              <h5 className="fs-14">Secondary</h5>
              <div id="slider-secondary" data-slider-color="secondary"></div>
            </div>

            <div className="mt-3">
              <h5 className="fs-14">Success</h5>
              <div id="slider-success" data-slider-color="success"></div>
            </div>

            <div className="mt-3">
              <h5 className="fs-14">Info</h5>
              <div id="slider-info" data-slider-color="info"></div>
            </div>

            <div className="mt-3">
              <h5 className="fs-14">Warning</h5>
              <div id="slider-warning" data-slider-color="warning"></div>
            </div>

            <div className="mt-3">
              <h5 className="fs-14">Danger</h5>
              <div id="slider-danger" data-slider-color="danger"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Locking Sliders Together</h4>
          </div>
          <div className="card-body">
            <div className="slider" id="slider1"></div>
            <span className="example-val mt-2" id="slider1-span"></span>

            <div className="slider" id="slider2"></div>
            <span className="example-val mt-2" id="slider2-span"></span>

            <button id="lockbutton" className="btn btn-primary">Lock</button>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Tooltip</h4>
          </div>
          <div className="card-body">
            <div className="slider" id="slider-merging-tooltips"></div>
          </div>
        </div>
      </div>

      <div className="col-lg-12">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Soft Limits</h4>
          </div>
          <div className="card-body">
            <div className="mb-3 pb-5">
              <div className="slider" id="soft"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Color Picker</h4>
          </div>
          <div className="card-body">
            <div>
              <div className="sliders" id="red"></div>
              <div className="sliders" id="green"></div>
              <div className="sliders" id="blue"></div>

              <div id="result"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Vertical Range Slider</h4>
          </div>
          <div className="card-body">
            <div id="slider-vertical" className="mx-auto"></div>
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Vertical Range Slider</h4>
          </div>
          <div className="card-body">
            <div id="slider-connect-upper" className="mx-auto"></div>
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Vertical Range Slider</h4>
          </div>
          <div className="card-body">
            <div id="slider-vertical-tooltip" className="mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RangeSlider;
