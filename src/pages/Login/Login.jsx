import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/assets/logo.png";
import { login, signUp } from "../../Firebase";
import netflix__spinner from "../../assets/assets/netflix_spinner.gif";

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const user__auth = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (signState === "Sign In") {
      await login(email, password);
    } else {
      await signUp(email, password, name);
    }
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  };

  return loading ? (
    <div className="login__spinner">
      <img src={netflix__spinner} alt="Loading Spinner" />
    </div>
  ) : (
    <div className="login">
      <img src={logo} className="login__logo" alt="Netflix Logo" />
      <div className="login__form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your Name"
            />
          ) : (
            <></>
          )}
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
          />
          <button onClick={user__auth} type="submit">
            {signState}
          </button>
          <div className="form__help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form__switch">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already Have an Account?{" "}
              <span onClick={() => setSignState("Sign In")}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
