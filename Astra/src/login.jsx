import { useNavigate } from 'react-router-dom';
import './login.css';

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container">
        <div className="form-section">
          <h2>Sign-in</h2>

          <div className="input-group">
            <label htmlFor="email">
              Email<span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">
              Password<span className="required">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
            />
          </div>

          <div className="options">
            <div className="remember-me">
              <input type="checkbox" id="remember" name="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>

          <button onClick={handleLogin} type="button" className="login-btn">
            Login
          </button>

          <div className="signup-link">
            Don't Have an Account? <a href="#">Sign Up</a>
          </div>
        </div>

        <div className="logo-section">
          <img src='./logo.png' alt="Logo" className='theImage'></img>
        </div>
      </div>
    </div>
  );
}

export default Login;