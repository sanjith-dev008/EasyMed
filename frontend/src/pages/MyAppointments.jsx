import { useEffect, useState } from "react";
import axios from "axios";

function MyAppointments() {

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        const loadAppointments = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await axios.get(

                    "http://localhost:5000/appointments",

                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }

                );

                setAppointments(response.data);

            }
            catch (error) {

                console.log(error);

            }

        };

        loadAppointments();

    }, []);

    return (
  <div className="container mt-5">

    <h2 className="text-center mb-4">
      My Appointments
    </h2>

    {appointments.length === 0 ? (

      <div className="alert alert-info text-center">
        No appointments booked yet.
      </div>

    ) : (

      <div className="table-responsive">

        <table className="table table-striped table-bordered shadow">

          <thead className="table-primary">

            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Appointment Date</th>
            </tr>

          </thead>

          <tbody>

            {appointments.map((appointment) => (

              <tr key={appointment._id}>

                <td>{appointment.doctorId.name}</td>

                <td>{appointment.doctorId.specialization}</td>

                <td>
                  {new Date(appointment.date).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    )}

  </div>
);

}

export default MyAppointments;