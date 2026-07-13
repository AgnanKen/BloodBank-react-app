import React, { useEffect, useState } from "react";
import NavBar from "./NavBar";
import axios from "axios";

const ViewDonor = () => {
  const [data, changeData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    setLoading(true);

    axios
      .get("https://host-demo-app.onrender.com/api/donors")
      .then((response) => {
        changeData(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <h2 className="text-center mb-4">View Donor Details</h2>

        {loading && (
  <div className="loading-container">
    <div
      className="spinner-border text-success loading-spinner"
      role="status"
    >
      <span className="visually-hidden">Loading...</span>
    </div>

    <h4 className="loading-text mt-3">
      Fetching Donor Details...
    </h4>
  </div>
)}


        <div className="table-responsive">
          <table className="table table-dark table-hover table-bordered align-middle text-center">
            <thead className="table-success">
              <tr>
                <th>#</th>
                <th>Donor Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Blood Group</th>
                <th>Phone</th>
                <th>Email</th>
                <th>City</th>
                <th>Weight (kg)</th>
                <th>Last Donation</th>
              </tr>
            </thead>

            <tbody>
              {data.length > 0 ? (
                data.map((value, index) => (
                  <tr key={value.id || index}>
                    <td>{index + 1}</td>
                    <td>{value.donor_name}</td>
                    <td>{value.age}</td>
                    <td>{value.gender}</td>
                    <td>
                      <span className="blood-group">{value.blood_group}</span>
                    </td>
                    <td>{value.phone}</td>
                    <td>{value.email}</td>
                    <td>{value.city}</td>
                    <td>{value.weight_kg}</td>
                    <td>{value.last_donation_date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10">No donors found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewDonor;
