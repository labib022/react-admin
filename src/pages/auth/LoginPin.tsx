import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const LoginPin: React.FC = () => {
  const [pins, setPins] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newPins = [...pins];
    newPins[index] = value;
    setPins(newPins);

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !pins[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-xxl-4 col-lg-5 col-md-6">
        <div className="card">
          <div className="card-body p-4">
            <div className="text-center mb-4">
              <Link to="/">
                <img src="/images/logo-dark.svg" alt="logo" height="28" />
              </Link>
            </div>

            <div className="text-center mb-4">
              <img src="/images/users/avatar-1.svg" alt="user" className="rounded-circle avatar-xl" />
              <h4 className="mt-3 mb-0">Nowak Helme</h4>
              <p className="text-muted mb-0">Enter your 6-digit PIN to login.</p>
            </div>

            <form>
              <div className="mb-4">
                <div className="d-flex gap-2 justify-content-center">
                  {pins.map((pin, index) => (
                    <input
                      key={index}
                      type="text"
                      className="form-control text-center"
                      style={{ width: '50px', height: '50px', fontSize: '24px' }}
                      maxLength={1}
                      value={pin}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      ref={(el) => (inputRefs.current[index] = el)}
                    />
                  ))}
                </div>
              </div>

              <div className="d-grid mb-3">
                <Link to="/" className="btn btn-primary">
                  <i className="ri-login-box-line me-1"></i> Login
                </Link>
              </div>

              <div className="text-center">
                <p className="text-muted mb-0">
                  Forgot PIN?{' '}
                  <Link to="/auth/recover-password" className="text-primary fw-semibold">Reset</Link>
                </p>
              </div>
            </form>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">
                Not you?{' '}
                <Link to="/auth/login" className="text-primary fw-semibold">Sign In with Email</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPin;
