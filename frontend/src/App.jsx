import {
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import MyAppointments from "./pages/MyAppointments";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">

          <Link className="navbar-brand fw-bold" to="/">
            EasyMed
          </Link>

          <div className="navbar-nav ms-auto">

            {!token ? (
              <>
                <Link
                  className="nav-link"
                  to="/register"
                >
                  Register
                </Link>

                <Link
                  className="nav-link"
                  to="/login"
                >
                  Login
                </Link>
              </>
            ) : (
              <>
                <Link
                  className="nav-link"
                  to="/doctors"
                >
                  Doctors
                </Link>

                <Link
                  className="nav-link"
                  to="/appointment"
                >
                  Appointment
                </Link>

                <Link
                  className="nav-link"
                  to="/myappointments"
                >
                  My Appointments
                </Link>

                <button
                  className="btn btn-danger ms-3"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </div>
      </nav>

      <div className="container mt-4">

        <Routes>

          <Route
            path="/"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/doctors"
            element={
              <ProtectedRoute>
                <Doctors />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointment"
            element={
              <ProtectedRoute>
                <Appointment />
              </ProtectedRoute>
            }
          />

          <Route
            path="/myappointments"
            element={
              <ProtectedRoute>
                <MyAppointments />
              </ProtectedRoute>
            }
          />

        </Routes>

      </div>
    </>
  );
}

export default App;