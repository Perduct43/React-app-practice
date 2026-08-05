import { useState } from "react";
import "./App.css";

const App = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    jobPosition: "",
    email: "",
    phone: "",
    mobile: "",
    fax: ""
  });

  const [formDataErr, setFormDataErr] = useState({
    firstNameErr: "",
    lastNameErr: "",
    jobPositionErr: "",
    emailErr: "",
    phoneErr: "",
    mobileErr: "",
    faxErr: ""
  });

  const handleSave = (e: React.InputEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validator = validation();
    if (validator) {
      console.log("Submitted:", formData);
      setFormDataErr({
        firstNameErr: "",
        lastNameErr: "",
        jobPositionErr: "",
        emailErr: "",
        phoneErr: "",
        mobileErr: "",
        faxErr: ""
      });
    }
  };

  const validation = () => {
    let isValid = true;
    let err = {
      firstNameErr: "",
      lastNameErr: "",
      jobPositionErr: "",
      emailErr: "",
      phoneErr: "",
      mobileErr: "",
      faxErr: ""
    };

    if (!formData?.firstName) {
      isValid = false;
      err.firstNameErr = "You must enter your first name";
    }

    if (!formData?.lastName) {
      isValid = false;
      err.lastNameErr = "You must enter your last name";
    }

    if (!formData?.jobPosition) {
      isValid = false;
      err.jobPositionErr = "You must enter your job position";
    }

    if (!formData?.email) {
      isValid = false;
      err.emailErr = "You must enter your email address";
    }

    if (!formData?.phone) {
      isValid = false;
      err.phoneErr = "You must enter your phone";
    }

    if (!formData?.mobile) {
      isValid = false;
      err.mobileErr = "You must enter your mobile number";
    }

    if (!formData?.fax) {
      isValid = false;
      err.faxErr = "You must enter your fax";
    }

    setFormDataErr(err);
    return isValid;
  };

  return (
    <div className="container">
      <h2>Add New Employee</h2>

      <form onSubmit={handleSave}>
        <div className="grid">
          <div className="box">
            <label>First Name</label>
            <input
              type="text"
              value={formData?.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
            <p className="err">{formDataErr?.firstNameErr}</p>
          </div>

          <div className="box">
            <label>Last Name</label>
            <input
              type="text"
              value={formData?.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
            <p className="err">{formDataErr?.lastNameErr}</p>
          </div>

          <div className="box">
            <label>Job Position</label>
            <input
              type="text"
              className="blue-border"
              value={formData?.jobPosition}
              onChange={(e) =>
                setFormData({ ...formData, jobPosition: e.target.value })
              }
            />
            <p className="err">{formDataErr?.jobPositionErr}</p>
          </div>

          <div className="box">
            <label>Email Address</label>
            <input
              type="email"
              value={formData?.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <p className="err">{formDataErr?.emailErr}</p>
          </div>

          <div className="box">
            <label>Phone</label>
            <input
              type="tel"
              value={formData?.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
            <p className="err">{formDataErr?.phoneErr}</p>
          </div>

          <div className="box">
            <label>Mobile Number</label>
            <input
              type="tel"
              value={formData?.mobile}
              onChange={(e) =>
                setFormData({ ...formData, mobile: e.target.value })
              }
            />
            <p className="err">{formDataErr?.mobileErr}</p>
          </div>

          <div className="box">
            <label>Fax</label>
            <input
              type="text"
              value={formData?.fax}
              onChange={(e) =>
                setFormData({ ...formData, fax: e.target.value })
              }
            />
            <p className="err">{formDataErr?.faxErr}</p>
          </div>
        </div>

        <div className="buttons">
          <button type="submit" className="btn-purple1">
            Save
          </button>
          <button type="button" className="btn-purple2">
            Save & Add Another
          </button>
          <button type="button" className="btn-white">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default App;