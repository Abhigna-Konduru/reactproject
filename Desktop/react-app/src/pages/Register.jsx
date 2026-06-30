import { useNavigate } from "react-router-dom";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="mobile-screen">
        <div className="register-content">
          <h1>
            Create your <br />
            PopX account
          </h1>

          <div className="input-group">
            <label>Full Name*</label>
            <input type="text" placeholder="Enter full name" />
          </div>

          <div className="input-group">
            <label>Phone number*</label>
            <input type="tel" placeholder="Enter phone number" />
          </div>

          <div className="input-group">
            <label>Email address*</label>
            <input type="email" placeholder="Enter email address" />
          </div>

          <div className="input-group">
            <label>Password*</label>
            <input type="password" placeholder="Enter password" />
          </div>

          <div className="input-group">
            <label>Company name</label>
            <input type="text" placeholder="Enter company name" />
          </div>

          <div className="agency">
            <p>
              Are you an Agency?<span className="required">*</span>
            </p>

            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  defaultChecked
                />
                Yes
              </label>

              <label>
                <input
                  type="radio"
                  name="agency"
                  value="no"
                />
                No
              </label>
            </div>
          </div>

          <button
            className="register-btn"
            onClick={() => navigate("/account")}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;