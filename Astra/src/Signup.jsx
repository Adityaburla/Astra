import logo from './assets/logo.png';
import './signup.css';
function Signup() {
  return (
    <div className="signup-container">
      <div className="form-section">
        <h2>Sign-up</h2>

        <div className="input-group">
          <label htmlFor="username">Username<span className="required">*</span></label>
          <input
            type="text"
            id="username"
            name="username"
            required
            placeholder=""
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email<span className="required">*</span></label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder=""
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Create Password<span className="required">*</span></label>
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder=""
          />
        </div>

        <div className="input-group">
          <label htmlFor="confirmPassword">Re-type Password<span className="required">*</span></label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            required
            placeholder=""
          />
        </div>

        <div className="terms">
          <input type="checkbox" id="terms" name="terms" />
          <label htmlFor="terms">Accept all the terms and conditions</label>
        </div>

        <button type="submit" className="register-btn">Register</button>

        <div className="login-link">
          Already Have an Account? <a href="#">Login</a>
        </div>
      </div>

      <div className="logo-section">
        <img src={logo} alt="Astra Fitness and Gym Logo" className="logo" />
      </div>
    </div>
  );
}

export default Signup;