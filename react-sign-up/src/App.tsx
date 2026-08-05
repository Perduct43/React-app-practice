import { useState } from "react";
import "./App.css";

const App = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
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
    let errors = [];
    if (!email) {
      errors.push("You must enter your email");
    }
    if (!password) {
      errors.push("You must enter your password");
    }
    return errors.join(" and ");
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
              Convert your ideas<br></br> into successful<br></br> business.
            </h1>
          </div>
          <div className="section-2">
            <img
              className="sun-img"
              src="https://p16-common-sign.tiktokcdn-eu.com/tos-no1a-avt-0068c001-no/c799ca74d6a50dbf72a4e1194dcbb846~tplv-tiktokx-cropcenter:1080:1080.jpeg?dr=10399&refresh_token=8a345aec&x-expires=1783346400&x-signature=rpeA3exN8jh8N1s%2F2FZ0tgFPnBc%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=useast2b"
              alt=""
            />
            <h1>Get Started</h1>
            <h2>Welcome to HextaStudio - Let's get  started</h2>
            <p style={{ whiteSpace: "pre-line" }}>{err.offset || err}</p>
            <hr />
            <p>Your email</p>
            <input onChange={handleEmail} value={email} className="inputs" type="text" />
            <p>Create new password</p>
            <input onChange={handlePassword} value={password} className="inputs" type="password" />
            <button type="submit" className="create-acc">Create New Acoount</button>
          </div>
        </div>
      </form>
      <p>Your email is:<span>{email}</span></p>
      <p>Your password is:<span>{password}</span></p>
    </>
  );
};

export default App;