import React, { useState } from 'react';
import './Login.css'; // Make sure this path is correct
import logo from '../../assets/logo.png'; // Make sure this path is correct
import netflix_spinner from '../../assets/netflix_spinner.gif'; // Make sure this path is correct
import { login, signup } from '../../firebase'; // Assuming Firebase.js is two directories up
import { useNavigate } from 'react-router-dom'; // ADDED: Import useNavigate

const Login = () => {
  const navigate = useNavigate(); // ADDED: Initialize useNavigate
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const user_auth = async (event) => {
    event.preventDefault();
    setLoading(true);
    try { // ADDED: try...catch block for error handling
      if (signState === "Sign In") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      navigate('/'); // ADDED: Navigate to home page on success
    } catch (error) {
      // You should have a toast function here from react-toastify
      // toast.error(error.message); 
      console.error(error); // Log the error for debugging
    }
    setLoading(false);
  };

  return (
    <>
      {loading ? (
        <div className="login-spinner">
          <img src={netflix_spinner} alt="Loading" />
        </div>
      ) : (
        <div className="login">
          <img src={logo} alt="Netflix Logo" className="login-logo" />
          <div className="login-form">
            <h1>{signState}</h1>
            {/* MODIFIED: Add onSubmit to the form */}
            <form onSubmit={user_auth}>
              {signState === "Sign Up" && (
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)} 
                />
              )}
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
              />
              {/* MODIFIED: Remove onClick from the button, let the form handle it */}
              <button type="submit">{signState}</button>
            </form>
            <div className="form-help">
              <div className="remember">
                <input type="checkbox" />
                <label>Remember Me</label>
              </div>
              <p>Need Help?</p>
            </div>
            <div className="form-switch">
              {signState === "Sign In" ? (
                <p>
                  New to Netflix? <span onClick={() => setSignState("Sign Up")}>Sign Up Now</span>
                </p>
              ) : (
                <p>
                  Already have an account? <span onClick={() => setSignState("Sign In")}>Sign In Now</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;