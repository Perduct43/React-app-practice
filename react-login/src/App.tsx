import { useState } from "react";
import "./App.css";

const App = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [adress, setAdress] = useState("");
  const [subscribe, setSubscribe] = useState("");
  const [firstNameErr, setFirstNameErr] = useState("");
  const [lastNameErr, setLastNameErr] = useState("");
  const [userNameErr, setUserNameErr] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const [confirmPasswordErr, setConfirmPasswordErr] = useState("");
  const [ageErr, setAgeErr] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [genderErr, setGenderErr] = useState("");
  const [adressErr, setAdressErr] = useState("");
  const [subscribeErr, setSubscribeErr] = useState("");
  const handleFirstName = (e) => {
    console.log(e.target.value);
    setFirstName(e.target.value);
  };
  const handleLastName = (e) => {
    console.log(e.target.value);
    setLastName(e.target.value);
  };
  const handleUsername = (e) => {
    console.log(e.target.value);
    setUsername(e.target.value);
  };
  const handleEmail = (e) => {
    console.log(e.target.value);
    setEmail(e.target.value);
  };
  const handlePassword = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);
  };
  const handleConfirmPassword = (e) => {
    console.log(e.target.value)
    setConfirmPassword(e.target.value)
  }
  const handleAge = (e) => {
    console.log(e.target.value);
    setAge(e.target.value);
  };
  const handlePhone = (e) => {
    console.log(e.target.value);
    setPhone(e.target.value);
  };
  const handleGender = (e) => {
    console.log(e.target.value);
    setGender(e.target.value);
  };
  const handleAdress = (e) => {
    console.log(e.target.value);
    setAdress(e.target.value);
  };
  const handleSubscribe = (e) => {
    console.log(e.target.value);
    setSubscribe(e.target.value)
  }
  const handleSave = (e) => {
    e.preventDefault();
    const validator = validation();
    console.log("this is validator", validator);
    if (validator) {
      console.log("");
      setFirstNameErr("");
    }

    if (validator) {
      console.log("");
      setLastNameErr("");
    }

    if (validator) {
      console.log("");
      setUserNameErr("");
    }

    if (validator) {
      console.log("");
      setEmailErr("");
    }

    if (validator) {
      console.log("");
      setPasswordErr("");
    }

    if (validator ) {
      console.log("")
      setConfirmPasswordErr("");
    }

    if (validator) {
      console.log("");
      setAgeErr("");
    }

    if (validator) {
      console.log("");
      setPhoneErr("");
    }

    if (validator) {
      console.log("");
      setGenderErr("");
    }

    if (validator) {
      console.log("");
      setAdressErr("");
    }

    if (validator) {
      console.log("");
      setSubscribeErr("");
    }
  };

  const validation = () => {
    let isValid = true
    if (!firstName) {
      isValid = false
      setFirstNameErr("You must enter your first name");
    }
    if (!lastName) {
      isValid = false
      setLastName("You must enter your last name");
    }
    if (!username) {
      isValid = false
      setUserNameErr("You must enter your username");
    }
    if (!email) {
      isValid = false
      setEmailErr("You must enter your email");
    }
    if (!password) {
      isValid = false
      setPasswordErr("You must enter your password");
    }
    if (!confirmPassword) {
      isValid = false
      setConfirmPassword("You must enter your");
    }
    if (!age) {
      isValid = false
      setAgeErr("You must enter your age");
    }
    if (!phone) {
      isValid = false
      setPhoneErr("You must enter your phone number");
    }
    if (!gender) {
      isValid = false
      setGenderErr("You must select your gender");
    }
    if (!adress) {
      isValid = false
      setAdressErr("You must enter your address");
    }
    if (!subscribe) {
      isValid = false
      setSubscribeErr("You must subscribe");
    }
    return isValid;
  };

  return (
    <>
      <form onSubmit={handleSave} action="">
        <div className="container">
          <div className="main-div">
            <h1>Create An Account</h1>
            <div className="first-row">
              <div>
                <h3>First Name</h3>
                <input
                  value={firstName}
                  onChange={handleFirstName}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                <p>{firstNameErr}</p>
              </div>
              <div>
                <h3>Last Name</h3>
                <input
                  value={lastName}
                  onChange={handleLastName}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                 <p>{lastNameErr}</p>
              </div>
            </div>
            <div className="first-row">
              <div>
                <h3>Username</h3>
                <input
                  value={username}
                  onChange={handleUsername}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                 <p>{userNameErr}</p>
              </div>
              <div>
                <h3>Email</h3>
                <input
                  value={email}
                  onChange={handleEmail}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                 <p>{emailErr}</p>
              </div>
            </div>
            <div className="first-row">
              <div>
                <h3>Password</h3>
                <input
                  value={password}
                  onChange={handlePassword}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                 <p>{passwordErr}</p>
              </div>
              <div>
                <h3>Confirm Password</h3>
                <input
                  value={confirmPassword}
                  onChange={handleConfirmPassword}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                 <p>{confirmPasswordErr}</p>
              </div>
            </div>
            <div className="first-row">
              <div>
                <h3>Age</h3>
                <input
                  value={age}
                  onChange={handleAge}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                 <p>{ageErr}</p>
              </div>
              <div>
                <h3>Phone Number</h3>
                <input
                  value={phone}
                  onChange={handlePhone}
                  className="inputs"
                  type="text"
                  name=""
                  id=""
                />
                <p>{phoneErr}</p>
              </div>
            </div>
            <div className="last-div">
              <h3>Gender</h3>
              <select value={gender} onChange={handleGender} className="inputs">
                <option value="">Select...</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <p>{genderErr}</p>
            </div>
            <div className="last-div">
              <h3>Full Address</h3>
              <textarea
                value={adress}
                onChange={handleAdress}
                className="adress-input"
                name=""
                id=""
                cols={10}
              ></textarea>
              <p>{adressErr}</p>
              <div></div>
              <div className="checkboxtext">
                <input
                  type="checkbox"
                  name=""
                  id=""
                  checked={subscribe}
                  onChange={handleSubscribe}
                />{" "}
                Subscribe to our monthly newsletter and product updates..
              </div>
              <p>{subscribeErr}</p>
              <button type="submit" className="Sub-but">
                Register Account
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default App;
