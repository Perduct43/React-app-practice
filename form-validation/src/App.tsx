import { useState } from "react";
import "./App.css";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
  });

  const [formDataErr, setFormDataErr] = useState({
    nameErr: "",
  });

  const handleSave = (e: React.InputEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validator = validation();
    if (validator) {
      console.log("Submitted:", formData.name);
      setFormDataErr({
        nameErr: "",
      });
    }
  };

  const validation = () => {
    let isValid = true;

    if (!formData?.name) {
      isValid = false;
      setFormDataErr({
        nameErr: "You must enter your name",
      });
    }

    return isValid;
  };

  return (
    <>
      <form onSubmit={ handleSave}>
        <div className="container">
          <div className="second-section">
            <h1>Sign Up</h1>

            <div className="field">
              <input
                placeholder="Name"
                value={formData?.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="inputs"
                type="text"
              />
              <p className="err">{formDataErr?.nameErr}</p>
            </div>

            <button type="submit" className="Join-button">
              Save
            </button>

            <p>Your name is: {formData?.name}</p>
          </div>
        </div>
      </form>
    </>
  );
};

export default App;