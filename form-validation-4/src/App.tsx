import { useState } from "react";
import "./App.css";

const App = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [formDataErr, setFormDataErr] = useState({
    firstNameErr: "",
    lastNameErr: "",
    emailErr: "",
    passwordErr: "",
  });

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validator = validation();
    if (validator) {
      console.log("Form submitted successfully:", formData);
      setFormDataErr({
        firstNameErr: "",
        lastNameErr: "",
        emailErr: "",
        passwordErr: "",
      });
    }
  };

  const validation = () => {
    let isValid = true;

    if (!formData?.firstName) {
      isValid = false;
      setFormDataErr((previousValue) => ({
        ...previousValue,
        firstNameErr: "You must enter your first name",
      }));
    }

    if (!formData?.lastName) {
      isValid = false;
      setFormDataErr((previousValue) => ({
        ...previousValue,
        lastNameErr: "You must enter your last name",
      }));
    }

    if (!formData?.email) {
      isValid = false;
      setFormDataErr((previousValue) => ({
        ...previousValue,
        emailErr: "You must enter your email",
      }));
    }

    if (!formData?.password) {
      isValid = false;
      setFormDataErr((previousValue) => ({
        ...previousValue,
        passwordErr: "You must enter your password",
      }));
    }

    return isValid;
  };

  return (
    <>
      <form onSubmit={handleSave}>
        <div className="container">
          <img
            className="main-img"
            src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSu9XihH7KDWBg9Qg-IO6FwO07Ua60yqhPuutyt0rMYINiHuv6j"
            alt=""
          />
          <div className="second-section">
            <h1>Sign Up</h1>

            <div className="name-wrapper">
              <div className="field">
                <input
                  placeholder="First Name"
                  value={formData?.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="inputs"
                  type="text"
                />
                <p className="err">{formDataErr?.firstNameErr}</p>
              </div>

              <div className="field">
                <input
                  placeholder="Last Name"
                  value={formData?.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="inputs"
                  type="text"
                />
                <p className="err">{formDataErr?.lastNameErr}</p>
              </div>
            </div>

            <div className="field">
              <input
                placeholder="Email"
                value={formData?.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="inputs"
                type="text"
              />
              <p className="err">{formDataErr?.emailErr}</p>
            </div>

            <div className="field">
              <input
                placeholder="Password"
                value={formData?.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="inputs"
                type="password"
              />
              <p className="err">{formDataErr?.passwordErr}</p>
            </div>

            <div style={{ display: "flex" }}>
              <input type="checkbox" />
              <h2>Accept Terms & Conditions</h2>
            </div>

            <button type="submit" className="Join-button">
              Join us
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default App;