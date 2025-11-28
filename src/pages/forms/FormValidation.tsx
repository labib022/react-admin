import React, { useState } from 'react';

interface FormData {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  city: string;
  state: string;
  zip: string;
  terms: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  city?: string;
  state?: string;
  zip?: string;
  terms?: string;
}

const FormValidation: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    city: '',
    state: '',
    zip: '',
    terms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
      isValid = false;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
      isValid = false;
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
      isValid = false;
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
      isValid = false;
    }

    if (!formData.state.trim()) {
      newErrors.state = 'Please select a state';
      isValid = false;
    }

    if (!formData.zip.trim()) {
      newErrors.zip = 'Zip code is required';
      isValid = false;
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zip)) {
      newErrors.zip = 'Please enter a valid zip code';
      isValid = false;
    }

    if (!formData.terms) {
      newErrors.terms = 'You must agree to the terms';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (validated) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidated(true);

    if (validateForm()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      city: '',
      state: '',
      zip: '',
      terms: false,
    });
    setErrors({});
    setValidated(false);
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
                <li className="breadcrumb-item active">Validation</li>
              </ol>
            </div>
            <h4 className="page-title">Form Validation</h4>
          </div>
        </div>
      </div>

      {submitted && (
        <div className="row">
          <div className="col-12">
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              <strong>Success!</strong> Form submitted successfully.
              <button type="button" className="btn-close" onClick={() => setSubmitted(false)} aria-label="Close" />
            </div>
          </div>
        </div>
      )}

      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Custom Validation</h4>
              <p className="text-muted mb-0">Form validation with custom styles and feedback messages.</p>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} noValidate>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="firstName" className="form-label">
                      First name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${validated ? (errors.firstName ? 'is-invalid' : 'is-valid') : ''}`}
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Enter first name"
                    />
                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                    {!errors.firstName && validated && <div className="valid-feedback">Looks good!</div>}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="lastName" className="form-label">
                      Last name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${validated ? (errors.lastName ? 'is-invalid' : 'is-valid') : ''}`}
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Enter last name"
                    />
                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                    {!errors.lastName && validated && <div className="valid-feedback">Looks good!</div>}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="username" className="form-label">
                      Username <span className="text-danger">*</span>
                    </label>
                    <div className="input-group has-validation">
                      <span className="input-group-text">@</span>
                      <input
                        type="text"
                        className={`form-control ${validated ? (errors.username ? 'is-invalid' : 'is-valid') : ''}`}
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Choose a username"
                      />
                      {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">
                      Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-control ${validated ? (errors.email ? 'is-invalid' : 'is-valid') : ''}`}
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email"
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    {!errors.email && validated && <div className="valid-feedback">Looks good!</div>}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="city" className="form-label">
                      City <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${validated ? (errors.city ? 'is-invalid' : 'is-valid') : ''}`}
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                    />
                    {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                  </div>

                  <div className="col-md-3 mb-3">
                    <label htmlFor="state" className="form-label">
                      State <span className="text-danger">*</span>
                    </label>
                    <select
                      className={`form-select ${validated ? (errors.state ? 'is-invalid' : 'is-valid') : ''}`}
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                    >
                      <option value="">Choose...</option>
                      <option value="CA">California</option>
                      <option value="NY">New York</option>
                      <option value="TX">Texas</option>
                      <option value="FL">Florida</option>
                      <option value="IL">Illinois</option>
                    </select>
                    {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                  </div>

                  <div className="col-md-3 mb-3">
                    <label htmlFor="zip" className="form-label">
                      Zip <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${validated ? (errors.zip ? 'is-invalid' : 'is-valid') : ''}`}
                      id="zip"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder="Zip code"
                    />
                    {errors.zip && <div className="invalid-feedback">{errors.zip}</div>}
                  </div>
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input
                      className={`form-check-input ${validated ? (errors.terms ? 'is-invalid' : 'is-valid') : ''}`}
                      type="checkbox"
                      id="terms"
                      name="terms"
                      checked={formData.terms}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="terms">
                      Agree to terms and conditions
                    </label>
                    {errors.terms && <div className="invalid-feedback">{errors.terms}</div>}
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <button className="btn btn-primary" type="submit">
                    Submit form
                  </button>
                  <button className="btn btn-secondary" type="button" onClick={handleReset}>
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Browser Defaults</h4>
              <p className="text-muted mb-0">Using browser default validation feedback.</p>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="browserFirstName" className="form-label">
                    First name
                  </label>
                  <input type="text" className="form-control" id="browserFirstName" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="browserLastName" className="form-label">
                    Last name
                  </label>
                  <input type="text" className="form-control" id="browserLastName" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="browserEmail" className="form-label">
                    Email address
                  </label>
                  <input type="email" className="form-control" id="browserEmail" required />
                </div>

                <div className="mb-3">
                  <label htmlFor="browserPassword" className="form-label">
                    Password
                  </label>
                  <input type="password" className="form-control" id="browserPassword" required minLength={8} />
                  <div className="form-text">Must be at least 8 characters long.</div>
                </div>

                <div className="mb-3">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="browserTerms" required />
                    <label className="form-check-label" htmlFor="browserTerms">
                      Agree to terms and conditions
                    </label>
                  </div>
                </div>

                <button className="btn btn-primary" type="submit">
                  Submit form
                </button>
              </form>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h4 className="card-title">Tooltips</h4>
              <p className="text-muted mb-0">Validation feedback displayed as tooltips.</p>
            </div>
            <div className="card-body">
              <form className="needs-validation" noValidate>
                <div className="row g-3">
                  <div className="col-md-4 position-relative">
                    <label htmlFor="tooltipFirstName" className="form-label">
                      First name
                    </label>
                    <input type="text" className="form-control" id="tooltipFirstName" defaultValue="Mark" required />
                    <div className="valid-tooltip">Looks good!</div>
                  </div>

                  <div className="col-md-4 position-relative">
                    <label htmlFor="tooltipLastName" className="form-label">
                      Last name
                    </label>
                    <input type="text" className="form-control" id="tooltipLastName" defaultValue="Otto" required />
                    <div className="valid-tooltip">Looks good!</div>
                  </div>

                  <div className="col-md-4 position-relative">
                    <label htmlFor="tooltipUsername" className="form-label">
                      Username
                    </label>
                    <div className="input-group has-validation">
                      <span className="input-group-text">@</span>
                      <input type="text" className="form-control" id="tooltipUsername" required />
                      <div className="invalid-tooltip">Please choose a unique and valid username.</div>
                    </div>
                  </div>
                </div>

                <button className="btn btn-primary mt-3" type="submit">
                  Submit form
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormValidation;
