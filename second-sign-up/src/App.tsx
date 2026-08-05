import { useState } from "react";
import "./App.css";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState("");

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleAgree = (e) => {
    setAgree(e.target.checked);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const validator = validation();
    console.log("this is validator", validator);
    if (validator.length === 0) {
      console.log("");
      setErr("");
    } else {
      setErr(validator);
    }
  };

  const validation = () => {
    let errmessage = "";
    if (!name) {
      errmessage = "You must enter your name";
    } else if (!email) {
      errmessage = "You must enter your email";
    } else if (!password) {
      errmessage = "You must enter your password";
    } else if (!agree) {
      errmessage = "You must agree to the Terms & Privacy";
    }
    return errmessage;
  };

  return (
    <>
      <form onSubmit={handleSave} action="">
        <div className="container">
          <div>
            <img
              className="main-img"
              src="https://i.pinimg.com/236x/27/4a/e2/274ae24bbfd856ca4f8281071cb763e9.jpg"
              alt=""
            />
            <h1 className="main-text">
              Speed up your work<br></br> with our Web App
            </h1>
            <p className="sub-text">You can easily</p>
          </div>

          <div className="section-2">
            <h1>Get Started Now</h1>
            <h2>Please log in to your account to continue.</h2>
            <p>{err}</p>
            
            <p>Name</p>
            <input onChange={handleName} value={name} className="inputs" type="text" placeholder="Enter your name..." />
            
            <p>Email address</p>
            <input onChange={handleEmail} value={email} className="inputs" type="text" placeholder="workmail@gmail.com" />
            
            <p>Password</p>
            <input onChange={handlePassword} value={password} className="inputs" type="password" placeholder="************" />
            
            <div className="terms-container">
              <input onChange={handleAgree} type="checkbox" />
              <p>I agree to the Terms & Privacy</p>
            </div>

            <button type="submit" className="create-acc">Log in</button>
            
            <p className="divider">Or</p>

            <button type="button" className="social-btn google-btn">Login with Google</button>
            <button type="button" className="social-btn apple-btn">Login with Apple</button>
          </div>
        </div>
      </form>
    </>
  );
};

export default App;