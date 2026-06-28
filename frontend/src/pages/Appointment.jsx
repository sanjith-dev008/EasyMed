import { useEffect, useState } from "react";
import axios from "axios";

function Appointment() {

    const [doctors, setDoctors] = useState([]);

    const [appointment, setAppointment] = useState({
        doctorId: "",
        date: ""
    });

    useEffect(() => {

    const loadDoctors = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/doctors"
            );

            setDoctors(response.data);

        } catch (error) {

            console.error(error);
            alert("Failed to load doctors");

        }

    };

    loadDoctors();

}, []);

    const handleChange = (e) => {

        setAppointment({
            ...appointment,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const data = {
                doctorId: appointment.doctorId,
                date: appointment.date
            };

            const response = await axios.post(

                "http://localhost:5000/appointments",

                data,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            alert(response.data.message);

            setAppointment({
                doctorId: "",
                date: ""
            });

        }
        catch (error) {

            console.log(error);

            alert("Booking Failed");

        }

    };
    const today = new Date().toISOString().split("T")[0];

    return (
  <div className="container mt-5">
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow">
          <div className="card-body">

            <h2 className="text-center mb-4">
              Book Appointment
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Select Doctor
                </label>

                <select
                  className="form-select"
                  name="doctorId"
                  value={appointment.doctorId}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Choose a doctor
                  </option>

                  {doctors.map((doctor) => (
                    <option
                      key={doctor._id}
                      value={doctor._id}
                    >
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label">
                  Appointment Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  name="date"
                  value={appointment.date}
                  onChange={handleChange}
                  min={today}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success btn-lg w-100"
              >
                Book Appointment
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  </div>
);

}

export default Appointment;