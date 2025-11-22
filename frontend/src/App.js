import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Workers from "./pages/Workers";
import Work from "./pages/Work";   // ⬅ renamed
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import "./styles/App.css";
import "bootstrap/dist/css/bootstrap.min.css";



function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-section">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/workers" element={<Workers />} />
            <Route path="/work" element={<Work />} /> {/* ⬅ renamed */}
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
