import { useState } from "react";
import "./App.css";
const App = () => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")
  const [adress, setAdress] = useState("")

  const handleFirstName = (e) => {
    console.log(e.target.value)
    setFirstName(e.target.value)
  }
  const handleLastName = (e) => {
    console.log(e.target.value)
    setLastName(e.target.value)
  }
  const handleAge = (e) => {
    console.log(e.target.value)
    setAge(e.target.value)
  }
  const handleEmail = (e) => {
    console.log(e.target.value)
    setEmail(e.target.value)
  }
  const handleAdress = (e) => {
    console.log(e.target.value)
    setAdress(e.target.value)
  }
  return (
    <>
      <div className="container">
        <div className="main-div">
          <h1>Registration Form</h1>
          <div className="first-row">
            <div>
              <h3>First Name</h3>
              <input value={firstName} onChange={handleFirstName} className="inputs" type="text" name="" id="" />
            </div>
            <div>
              <h3>Last Name</h3>
              <input value={lastName} onChange={handleLastName} className="inputs" type="text" name="" id="" />
            </div>
          </div>
          <div className="first-row">
            <div>
              <h3>Age</h3>
              <input value={age} onChange={handleAge} className="inputs" type="text" name="" id="" />
            </div>
            <div>
              <h3>Email Adress</h3>
              <input value={email} onChange={handleEmail} className="inputs" type="text" name="" id="" />
            </div>
          </div>
          <div className="last-div">
              <h3>Adress</h3>
              <textarea value={adress} onChange={handleAdress} className="adress-input" name="" id="" cols={10}></textarea>
              <button className="Sub-but">Shubmit Details</button>
            </div>
        </div>
      </div>
    </>
  );
};

export default App;