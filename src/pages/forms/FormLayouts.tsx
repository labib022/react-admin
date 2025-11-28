import React from 'react';

const FormLayouts: React.FC = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="page-title-box">
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <a href="/">Adminto</a>
                </li>
                <li className="breadcrumb-item">
                  <a href="/forms">Forms</a>
                </li>
                <li className="breadcrumb-item active">Layouts</li>
              </ol>
            </div>
            <h4 className="page-title">Form Layouts</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Vertical Form</h4>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="verticalEmail" className="form-label">
                    Email address
                  </label>
                  <input type="email" className="form-control" id="verticalEmail" placeholder="Enter email" />
                  <div className="form-text">We'll never share your email with anyone else.</div>
                </div>
                <div className="mb-3">
                  <label htmlFor="verticalPassword" className="form-label">
                    Password
                  </label>
                  <input type="password" className="form-control" id="verticalPassword" placeholder="Password" />
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="verticalCheck" />
                  <label className="form-check-label" htmlFor="verticalCheck">
                    Remember me
                  </label>
                </div>
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </form>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Horizontal Form</h4>
            </div>
            <div className="card-body">
              <form>
                <div className="row mb-3">
                  <label htmlFor="horizontalEmail" className="col-sm-3 col-form-label">
                    Email
                  </label>
                  <div className="col-sm-9">
                    <input type="email" className="form-control" id="horizontalEmail" placeholder="Email" />
                  </div>
                </div>
                <div className="row mb-3">
                  <label htmlFor="horizontalPassword" className="col-sm-3 col-form-label">
                    Password
                  </label>
                  <div className="col-sm-9">
                    <input type="password" className="form-control" id="horizontalPassword" placeholder="Password" />
                  </div>
                </div>
                <fieldset className="row mb-3">
                  <legend className="col-form-label col-sm-3 pt-0">Radios</legend>
                  <div className="col-sm-9">
                    <div className="form-check">
                      <input className="form-check-input" type="radio" name="gridRadios" id="gridRadios1" value="option1" defaultChecked />
                      <label className="form-check-label" htmlFor="gridRadios1">
                        First radio
                      </label>
                    </div>
                    <div className="form-check">
                      <input className="form-check-input" type="radio" name="gridRadios" id="gridRadios2" value="option2" />
                      <label className="form-check-label" htmlFor="gridRadios2">
                        Second radio
                      </label>
                    </div>
                    <div className="form-check disabled">
                      <input className="form-check-input" type="radio" name="gridRadios" id="gridRadios3" value="option3" disabled />
                      <label className="form-check-label" htmlFor="gridRadios3">
                        Third disabled radio
                      </label>
                    </div>
                  </div>
                </fieldset>
                <div className="row mb-3">
                  <div className="col-sm-9 offset-sm-3">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="gridCheck1" />
                      <label className="form-check-label" htmlFor="gridCheck1">
                        Remember me
                      </label>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-sm-9 offset-sm-3">
                    <button type="submit" className="btn btn-primary">
                      Sign in
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Inline Form</h4>
            </div>
            <div className="card-body">
              <form className="row row-cols-lg-auto g-3 align-items-center">
                <div className="col-12">
                  <label className="visually-hidden" htmlFor="inlineFormInput">
                    Name
                  </label>
                  <input type="text" className="form-control" id="inlineFormInput" placeholder="Jane Doe" />
                </div>

                <div className="col-12">
                  <label className="visually-hidden" htmlFor="inlineFormInputGroup">
                    Username
                  </label>
                  <div className="input-group">
                    <div className="input-group-text">@</div>
                    <input type="text" className="form-control" id="inlineFormInputGroup" placeholder="Username" />
                  </div>
                </div>

                <div className="col-12">
                  <label className="visually-hidden" htmlFor="inlineFormSelectPref">
                    Preference
                  </label>
                  <select className="form-select" id="inlineFormSelectPref">
                    <option value="">Choose...</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                  </select>
                </div>

                <div className="col-12">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="inlineFormCheck" />
                    <label className="form-check-label" htmlFor="inlineFormCheck">
                      Remember me
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Grid Form</h4>
            </div>
            <div className="card-body">
              <form>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="inputEmail4" className="form-label">
                      Email
                    </label>
                    <input type="email" className="form-control" id="inputEmail4" />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="inputPassword4" className="form-label">
                      Password
                    </label>
                    <input type="password" className="form-control" id="inputPassword4" />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="inputAddress" className="form-label">
                    Address
                  </label>
                  <input type="text" className="form-control" id="inputAddress" placeholder="1234 Main St" />
                </div>
                <div className="mb-3">
                  <label htmlFor="inputAddress2" className="form-label">
                    Address 2
                  </label>
                  <input type="text" className="form-control" id="inputAddress2" placeholder="Apartment, studio, or floor" />
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="inputCity" className="form-label">
                      City
                    </label>
                    <input type="text" className="form-control" id="inputCity" />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="inputState" className="form-label">
                      State
                    </label>
                    <select id="inputState" className="form-select">
                      <option value="">Choose...</option>
                      <option>California</option>
                      <option>New York</option>
                      <option>Texas</option>
                    </select>
                  </div>
                  <div className="col-md-2 mb-3">
                    <label htmlFor="inputZip" className="form-label">
                      Zip
                    </label>
                    <input type="text" className="form-control" id="inputZip" />
                  </div>
                </div>
                <div className="mb-3">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="gridCheck" />
                    <label className="form-check-label" htmlFor="gridCheck">
                      Check me out
                    </label>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">
                  Sign in
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Form Row / Gutters</h4>
            </div>
            <div className="card-body">
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="inputRowEmail" className="form-label">
                      Email
                    </label>
                    <input type="email" className="form-control" id="inputRowEmail" placeholder="Email" />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="inputRowPassword" className="form-label">
                      Password
                    </label>
                    <input type="password" className="form-control" id="inputRowPassword" placeholder="Password" />
                  </div>
                  <div className="col-12">
                    <label htmlFor="inputRowAddress" className="form-label">
                      Address
                    </label>
                    <input type="text" className="form-control" id="inputRowAddress" placeholder="1234 Main St" />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="inputRowCity" className="form-label">
                      City
                    </label>
                    <input type="text" className="form-control" id="inputRowCity" />
                  </div>
                  <div className="col-md-4">
                    <label htmlFor="inputRowState" className="form-label">
                      State
                    </label>
                    <select id="inputRowState" className="form-select">
                      <option value="">Choose...</option>
                      <option>California</option>
                      <option>New York</option>
                      <option>Texas</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label htmlFor="inputRowZip" className="form-label">
                      Zip
                    </label>
                    <input type="text" className="form-control" id="inputRowZip" />
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="gridRowCheck" />
                      <label className="form-check-label" htmlFor="gridRowCheck">
                        Check me out
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary">
                      Sign in
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Auto-sizing</h4>
            </div>
            <div className="card-body">
              <form className="row gy-2 gx-3 align-items-center">
                <div className="col-auto">
                  <label className="visually-hidden" htmlFor="autoSizingInput">
                    Name
                  </label>
                  <input type="text" className="form-control" id="autoSizingInput" placeholder="Jane Doe" />
                </div>
                <div className="col-auto">
                  <label className="visually-hidden" htmlFor="autoSizingInputGroup">
                    Username
                  </label>
                  <div className="input-group">
                    <div className="input-group-text">@</div>
                    <input type="text" className="form-control" id="autoSizingInputGroup" placeholder="Username" />
                  </div>
                </div>
                <div className="col-auto">
                  <label className="visually-hidden" htmlFor="autoSizingSelect">
                    Preference
                  </label>
                  <select className="form-select" id="autoSizingSelect">
                    <option value="">Choose...</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                  </select>
                </div>
                <div className="col-auto">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="autoSizingCheck" />
                    <label className="form-check-label" htmlFor="autoSizingCheck">
                      Remember me
                    </label>
                  </div>
                </div>
                <div className="col-auto">
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Label Sizing</h4>
            </div>
            <div className="card-body">
              <div className="mb-3 row">
                <label htmlFor="colFormLabelSm" className="col-sm-3 col-form-label col-form-label-sm">
                  Small
                </label>
                <div className="col-sm-9">
                  <input type="email" className="form-control form-control-sm" id="colFormLabelSm" placeholder="col-form-label-sm" />
                </div>
              </div>
              <div className="mb-3 row">
                <label htmlFor="colFormLabel" className="col-sm-3 col-form-label">
                  Normal
                </label>
                <div className="col-sm-9">
                  <input type="email" className="form-control" id="colFormLabel" placeholder="col-form-label" />
                </div>
              </div>
              <div className="row">
                <label htmlFor="colFormLabelLg" className="col-sm-3 col-form-label col-form-label-lg">
                  Large
                </label>
                <div className="col-sm-9">
                  <input type="email" className="form-control form-control-lg" id="colFormLabelLg" placeholder="col-form-label-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormLayouts;
