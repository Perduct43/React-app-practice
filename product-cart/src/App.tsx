import { useState } from "react";
import "./App.css";

const App = () => {
  const [formData, setFormData] = useState({
    productName: "",
    productCategory: "",
    type: "",
    sourceInventory: "",
    pricing: "",
    seo: "",
    description: ""
  });

  const [formDataErr, setFormDataErr] = useState({
    productNameErr: "",
    productCategoryErr: "",
    typeErr: "",
    sourceInventoryErr: "",
    pricingErr: "",
    seoErr: "",
    descriptionErr: ""
  });

  const handleSave = (e) => {
    e.preventDefault();
    const validator = validation();
    if (validator) {
      console.log("Submitted:", formData);
      setFormDataErr({
        productNameErr: "",
        productCategoryErr: "",
        typeErr: "",
        sourceInventoryErr: "",
        pricingErr: "",
        seoErr: "",
        descriptionErr: ""
      });
    }
  };

  const validation = () => {
    let isValid = true;
    let err = {
      productNameErr: "",
      productCategoryErr: "",
      typeErr: "",
      sourceInventoryErr: "",
      pricingErr: "",
      seoErr: "",
      descriptionErr: ""
    };

    if (!formData?.productName) {
      isValid = false;
      err.productNameErr = "You must enter a product name";
    }

    if (!formData?.productCategory) {
      isValid = false;
      err.productCategoryErr = "You must enter a product category";
    }

    if (!formData?.type) {
      isValid = false;
      err.typeErr = "You must select a type";
    }

    if (!formData?.sourceInventory) {
      isValid = false;
      err.sourceInventoryErr = "You must select a source inventory";
    }

    if (!formData?.pricing) {
      isValid = false;
      err.pricingErr = "You must enter a price";
    }

    if (!formData?.seo) {
      isValid = false;
      err.seoErr = "You must select an SEO option";
    }

    if (!formData?.description) {
      isValid = false;
      err.descriptionErr = "You must enter a description";
    }

    setFormDataErr(err);
    return isValid;
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Add New Product</h2>
        <p>Add a new product to showcase on your profile</p>
      </div>

      <form onSubmit={handleSave}>
        <div className="grid">
          <div className="box">
            <label>Product Name</label>
            <input
              type="text"
              placeholder="Fill your product name"
              value={formData?.productName}
              onChange={(e) =>
                setFormData({ ...formData, productName: e.target.value })
              }
            />
            <p className="err">{formDataErr?.productNameErr}</p>
          </div>

          <div className="box">
            <label>Product Category</label>
            <input
              type="text"
              placeholder="Search product Category"
              value={formData?.productCategory}
              onChange={(e) =>
                setFormData({ ...formData, productCategory: e.target.value })
              }
            />
            <p className="err">{formDataErr?.productCategoryErr}</p>
          </div>

          <div className="box">
            <label>Type</label>
            <select
              value={formData?.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="physical">Physical</option>
              <option value="digital">Digital</option>
            </select>
            <p className="err">{formDataErr?.typeErr}</p>
          </div>

          <div className="box">
            <label>Source inventory</label>
            <select
              value={formData?.sourceInventory}
              onChange={(e) =>
                setFormData({ ...formData, sourceInventory: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="warehouse1">Warehouse 1</option>
              <option value="warehouse2">Warehouse 2</option>
            </select>
            <p className="err">{formDataErr?.sourceInventoryErr}</p>
          </div>

          <div className="box">
            <label>Pricing</label>
            <input
              type="text"
              placeholder="$300"
              value={formData?.pricing}
              onChange={(e) =>
                setFormData({ ...formData, pricing: e.target.value })
              }
            />
            <p className="err">{formDataErr?.pricingErr}</p>
          </div>

          <div className="box">
            <label>SEO</label>
            <select
              value={formData?.seo}
              onChange={(e) =>
                setFormData({ ...formData, seo: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="optimized">Optimized</option>
              <option value="standard">Standard</option>
            </select>
            <p className="err">{formDataErr?.seoErr}</p>
          </div>
        </div>

        <div className="box" style={{ marginTop: "15px" }}>
          <label>Description</label>
          <textarea
            placeholder="Describe your product here thoroughly"
            value={formData?.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
          <p className="err">{formDataErr?.descriptionErr}</p>
        </div>

        <div className="buttons">
          <button type="button" className="btn-white">
            Reset Data
          </button>
          <button type="button" className="btn-white">
            Save as a draft
          </button>
          <button type="submit" className="btn-purple1">
            Add now
          </button>
        </div>
      </form>
    </div>
  );
};

export default App;