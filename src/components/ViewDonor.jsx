import React, { useEffect, useState } from "react";
import NavBar from "./NavBar";
import axios from "axios";

const ViewDonor = () => {
  const [data, changeData] = useState([]);

  const fetchData = () => {
    axios
      .get("https://host-demo-app.onrender.com/api/donors")
      .then((response) => {
        changeData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <NavBar />
      <center>
        <h2>View Donor Details</h2>
      </center>

      <div className="container">
        <div className="row g-3">
          {data.map((value, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-4">
              <div className="card h-100 shadow border-0 rounded-4">
                <div className="card-body">
                  <h4
                    className="fw-bold text-center mb-3"
                    style={{ color: "#08b179" }}
                  >
                    {value.donor_name}
                  </h4>

                  <p className="card-text">
                    <strong>Age :</strong> {value.age}
                    <br />
                    <strong>Gender :</strong> {value.gender}
                    <br />
                    <strong>Phone :</strong> {value.phone}
                    <br />
                    <strong>City :</strong> {value.city}
                    <br />
                    <strong>Blood Group :</strong> {value.blood_group}
                    <br/>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewDonor;
