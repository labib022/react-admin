import React from 'react';

const Ratings: React.FC = () => {
  return (
    <div className="row row-cols-lg-2">
      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Basic 5 star rater</h4>
          </div>
          <div className="card-body">
            <div>
              <div id="rater" dir="ltr"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">5 star rater with step</h4>
          </div>
          <div className="card-body">
            <div>
              <div id="rater-step" dir="ltr"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Custom Messages Example</h4>
          </div>
          <div className="card-body">
            <div>
              <div id="rater2" dir="ltr"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Unlimited Number</h4>
          </div>
          <div className="card-body">
            <p className="text-muted">You can have unlimited number of stars. Example with 16 stars.
              readOnly option is set to true.</p>
            <div>
              <div id="rater3" dir="ltr"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Random Number</h4>
          </div>
          <div className="card-body">
            <div>
              <div id="rater4" dir="ltr"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">On Hover Event Example</h4>
          </div>
          <div className="card-body">
            <div dir="ltr">
              <div id="rater5" className="align-middle"></div>
              <span className="live-rating badge bg-info align-middle ms-2"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Clear/Reset Rater Example</h4>
          </div>
          <div className="card-body">
            <div dir="ltr">
              <div id="rater6" className="align-middle"></div>
              <span className="clear-rating"></span>
              <button id="rater6-button" className="btn btn-light btn-sm ms-2">Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div className="col">
        <div className="card">
          <div className="card-header border-bottom border-dashed d-flex align-items-center">
            <h4 className="header-title">Right to left support</h4>
          </div>
          <div className="card-body">
            <div dir="rtl">
              <span id="rater7"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ratings;
