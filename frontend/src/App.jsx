import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { withAuthenticationRequired } from "@auth0/auth0-react";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Footer from "./components/Footer";

// Protect the component
const ProtectedDashboard = withAuthenticationRequired(Dashboard);
const ProtectedProfile = withAuthenticationRequired(Profile);
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<ProtectedDashboard />} />
        <Route path="/profile" element={<ProtectedProfile />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;