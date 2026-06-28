import { useEffect, useState } from "react";
import axios from "axios";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get("http://localhost:5000/doctors");
        setDoctors(response.data);
      } catch (error) {
        console.log(error);
        alert("Failed to fetch doctors");
      }
    };

    fetchDoctors();
  }, []);
  return (
  <div className="container mt-5">
    <h2 className="text-center mb-4">
      Our Doctors
    </h2>

    <div className="row">
      {doctors.length === 0 ? (
        <div className="col-12 text-center">
          <p>No doctors available.</p>
        </div>
      ) : (
        doctors.map((doctor) => (
          <div
            key={doctor._id}
            className="col-md-6 col-lg-4 mb-4"
          >
            <div className="card shadow h-100">
              <div className="card-body">

                <h4 className="card-title">
                  {doctor.name}
                </h4>

                <p className="card-text">
                  <strong>Specialization:</strong>{" "}
                  {doctor.specialization}
                </p>

              </div>
            </div>
          </div>
        ))
      )}
    </div>
  </div>
);
}

export default Doctors;