import React, { useState } from "react";
import NavBar from "./NavBar";
import axios from "axios";

const AddDonor = () => {
  const [input, ChangeInput] = useState({
    donor_name: "",
    age: "",
    gender: "",
    blood_group: "",
    phone: "",
    email: "",
    city: "",
    weight_kg: "",
    last_donation_date: "",
  });

  const inputHandler = (event) => {
    ChangeInput({ ...input, [event.target.name]: event.target.value });
  };

  const readValue = () => {
    console.log(input);

    axios
      .post("https://host-demo-app.onrender.com/api/add-donor", input)
      .then((response) => {
        console.log(response.data);

        alert("Donor added succesfully");
      })
      .catch((error) => {
        console.error("Error Adding Donor:", error);
        console.log(error.response);
        console.log(error.response.data);
        console.log(error.response.status);

        alert("Failed to Add Donor!!");
      });
  };
  return (
    <div>
      <NavBar />
      <center>
        <h2>Add Donor</h2>
      </center>
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Donor Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="donor_name"
                  value={input.donor_name}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Age
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="age"
                  value={input.age}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Gender
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="gender"
                  value={input.gender}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Blood_Group
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="blood_group"
                  value={input.blood_group}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Phone
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={input.phone}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Email
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="email"
                  value={input.email}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  City
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={input.city}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Weight
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="weight_kg"
                  value={input.weight_kg}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Last_Donation Date
                </label>
                <input
                  type="date"
                  className="form-control"
                  name="last_donation_date"
                  value={input.last_donation_date}
                  onChange={inputHandler}
                />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <button className="btn btn-success" onClick={readValue}>
                  Add Donor
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDonor;
