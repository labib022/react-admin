import React, { useState } from 'react';

const FormElements: React.FC = () => {
  const [formData, setFormData] = useState({
    textInput: '',
    email: '',
    password: '',
    placeholder: '',
    readonlyInput: 'Readonly value',
    disabledInput: 'Disabled value',
    textarea: '',
    select: '',
    multiSelect: [] as string[],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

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
                <li className="breadcrumb-item active">Form Elements</li>
              </ol>
            </div>
            <h4 className="page-title">Form Elements</h4>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Input Types</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="textInput" className="form-label">
                  Text
                </label>
                <input
                  type="text"
                  id="textInput"
                  name="textInput"
                  className="form-control"
                  value={formData.textInput}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="placeholder" className="form-label">
                  Placeholder
                </label>
                <input
                  type="text"
                  id="placeholder"
                  name="placeholder"
                  className="form-control"
                  placeholder="Placeholder text"
                  value={formData.placeholder}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="textarea" className="form-label">
                  Textarea
                </label>
                <textarea
                  id="textarea"
                  name="textarea"
                  className="form-control"
                  rows={5}
                  value={formData.textarea}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="readonlyInput" className="form-label">
                  Readonly
                </label>
                <input
                  type="text"
                  id="readonlyInput"
                  className="form-control"
                  value={formData.readonlyInput}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label htmlFor="disabledInput" className="form-label">
                  Disabled
                </label>
                <input
                  type="text"
                  id="disabledInput"
                  className="form-control"
                  value={formData.disabledInput}
                  disabled
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Static Control</label>
                <p className="form-control-plaintext">email@example.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Input Sizes</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="smallInput" className="form-label">
                  Small Input
                </label>
                <input type="text" id="smallInput" className="form-control form-control-sm" placeholder="Small input" />
              </div>

              <div className="mb-3">
                <label htmlFor="defaultInput" className="form-label">
                  Default Input
                </label>
                <input type="text" id="defaultInput" className="form-control" placeholder="Default input" />
              </div>

              <div className="mb-3">
                <label htmlFor="largeInput" className="form-label">
                  Large Input
                </label>
                <input type="text" id="largeInput" className="form-control form-control-lg" placeholder="Large input" />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Select</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="select" className="form-label">
                  Default Select
                </label>
                <select
                  id="select"
                  name="select"
                  className="form-select"
                  value={formData.select}
                  onChange={handleChange}
                >
                  <option value="">Open this select menu</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="smallSelect" className="form-label">
                  Small Select
                </label>
                <select id="smallSelect" className="form-select form-select-sm">
                  <option value="">Open this select menu</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="largeSelect" className="form-label">
                  Large Select
                </label>
                <select id="largeSelect" className="form-select form-select-lg">
                  <option value="">Open this select menu</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="multiSelect" className="form-label">
                  Multiple Select
                </label>
                <select id="multiSelect" className="form-select" multiple>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                  <option value="4">Four</option>
                  <option value="5">Five</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Checkboxes & Radios</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label d-block">Checkboxes</label>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check1" />
                  <label className="form-check-label" htmlFor="check1">
                    Default checkbox
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check2" defaultChecked />
                  <label className="form-check-label" htmlFor="check2">
                    Checked checkbox
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check3" disabled />
                  <label className="form-check-label" htmlFor="check3">
                    Disabled checkbox
                  </label>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label d-block">Radios</label>
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="radios" id="radio1" defaultChecked />
                  <label className="form-check-label" htmlFor="radio1">
                    Default radio
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="radios" id="radio2" />
                  <label className="form-check-label" htmlFor="radio2">
                    Second radio
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="radios" id="radio3" disabled />
                  <label className="form-check-label" htmlFor="radio3">
                    Disabled radio
                  </label>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label d-block">Inline Checkboxes</label>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="checkbox" id="inlineCheck1" />
                  <label className="form-check-label" htmlFor="inlineCheck1">
                    1
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="checkbox" id="inlineCheck2" />
                  <label className="form-check-label" htmlFor="inlineCheck2">
                    2
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="checkbox" id="inlineCheck3" disabled />
                  <label className="form-check-label" htmlFor="inlineCheck3">
                    3 (disabled)
                  </label>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label d-block">Switches</label>
                <div className="form-check form-switch">
                  <input className="form-check-input" type="checkbox" id="switch1" />
                  <label className="form-check-label" htmlFor="switch1">
                    Default switch
                  </label>
                </div>
                <div className="form-check form-switch">
                  <input className="form-check-input" type="checkbox" id="switch2" defaultChecked />
                  <label className="form-check-label" htmlFor="switch2">
                    Checked switch
                  </label>
                </div>
                <div className="form-check form-switch">
                  <input className="form-check-input" type="checkbox" id="switch3" disabled />
                  <label className="form-check-label" htmlFor="switch3">
                    Disabled switch
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Input Groups</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Basic Addon</label>
                <div className="input-group">
                  <span className="input-group-text">@</span>
                  <input type="text" className="form-control" placeholder="Username" />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Right Addon</label>
                <div className="input-group">
                  <input type="text" className="form-control" placeholder="Recipient's username" />
                  <span className="input-group-text">@example.com</span>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Both Addons</label>
                <div className="input-group">
                  <span className="input-group-text">$</span>
                  <input type="text" className="form-control" placeholder="Amount" />
                  <span className="input-group-text">.00</span>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Button Addon</label>
                <div className="input-group">
                  <button className="btn btn-primary" type="button">
                    Button
                  </button>
                  <input type="text" className="form-control" placeholder="Button addon" />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Button with Dropdown</label>
                <div className="input-group">
                  <button
                    className="btn btn-secondary dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Dropdown
                  </button>
                  <ul className="dropdown-menu">
                    <li>
                      <a className="dropdown-item" href="#">
                        Action
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        Another action
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#">
                        Something else
                      </a>
                    </li>
                  </ul>
                  <input type="text" className="form-control" placeholder="Dropdown addon" />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Checkbox Addon</label>
                <div className="input-group">
                  <div className="input-group-text">
                    <input className="form-check-input mt-0" type="checkbox" aria-label="Checkbox" />
                  </div>
                  <input type="text" className="form-control" placeholder="Checkbox addon" />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Radio Addon</label>
                <div className="input-group">
                  <div className="input-group-text">
                    <input className="form-check-input mt-0" type="radio" aria-label="Radio" />
                  </div>
                  <input type="text" className="form-control" placeholder="Radio addon" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Floating Labels</h4>
            </div>
            <div className="card-body">
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                <label htmlFor="floatingInput">Email address</label>
              </div>

              <div className="form-floating mb-3">
                <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                <label htmlFor="floatingPassword">Password</label>
              </div>

              <div className="form-floating mb-3">
                <textarea
                  className="form-control"
                  placeholder="Leave a comment here"
                  id="floatingTextarea"
                  style={{ height: '100px' }}
                />
                <label htmlFor="floatingTextarea">Comments</label>
              </div>

              <div className="form-floating">
                <select className="form-select" id="floatingSelect">
                  <option value="">Open this select menu</option>
                  <option value="1">One</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                </select>
                <label htmlFor="floatingSelect">Works with selects</label>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Other Input Types</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="dateInput" className="form-label">
                  Date
                </label>
                <input type="date" className="form-control" id="dateInput" />
              </div>

              <div className="mb-3">
                <label htmlFor="timeInput" className="form-label">
                  Time
                </label>
                <input type="time" className="form-control" id="timeInput" />
              </div>

              <div className="mb-3">
                <label htmlFor="colorInput" className="form-label">
                  Color Picker
                </label>
                <input type="color" className="form-control form-control-color" id="colorInput" defaultValue="#5b69bc" />
              </div>

              <div className="mb-3">
                <label htmlFor="rangeInput" className="form-label">
                  Range Input
                </label>
                <input type="range" className="form-range" id="rangeInput" />
              </div>

              <div className="mb-3">
                <label htmlFor="fileInput" className="form-label">
                  File Input
                </label>
                <input type="file" className="form-control" id="fileInput" />
              </div>

              <div className="mb-3">
                <label htmlFor="multiFileInput" className="form-label">
                  Multiple Files
                </label>
                <input type="file" className="form-control" id="multiFileInput" multiple />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormElements;
