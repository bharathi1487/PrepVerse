import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import girlImage from "./assets/codinggirl.png";
import Featurecard from "./components/Featurecard";

function App() {
    const[showLogin, setShowLogin] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    function handleLogin() {
           setMessage("Welcome" +" " + email);
            setIsLoggedIn(true);
            setShowLogin(false);
    }
  return (
    <div>
      <Navbar 
          showLogin={showLogin}
          setShowLogin={setShowLogin}
      />
      {showLogin && (
  <div className="login-form">

    <input
      type="email"
      placeholder="Enter Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

   <button onClick={handleLogin}>
  Login
   </button>

  </div>
)}
  <p style={{ color: "white", textAlign: "center" }}>
  {message}
 </p>

{isLoggedIn && (
  <div className="dashboard">

    <h2>Welcome to PrepVerse Dashboard </h2>

    <div className="dashboard-cards">

      <div className="dashboard-card">
        <h3>DSA Progress</h3>
        <p>0%</p>
      </div>

      <div className="dashboard-card">
        <h3>Aptitude Progress</h3>
        <p>0%</p>
      </div>

      <div className="dashboard-card">
        <h3>Mock Tests</h3>
        <p>0 Completed</p>
      </div>

      <div className="dashboard-card">
        <h3>Roadmap Status</h3>
        <p>Not Started</p>
      </div>

    </div>

  </div>
)}
      <div className="hero-section">
        <div className="left">
          <h1 className="title">
            Prepare Smarter,
            <br />
            Get Placed Faster.
          </h1>

          <p className="description">
            Crack placements with confidence.
          </p>

          <button className="start-btn">
            Get Started
          </button>
        </div>

        <div className="right">
          <img
            src={girlImage}
            alt="girl coding"
            className="hero-image"
          />
        </div>
      </div>

      <div className="features">
        <Featurecard
          title="DSA Tracker"
          description="Track your coding progress."
        />

        <Featurecard
          title="AI Roadmap"
          description="Get personalized study plans."
        />

        <Featurecard
          title="Mock Tests"
          description="Practice placement tests."
        />

        <Featurecard
          title="Analytics"
          description="Track strengths and weaknesses."
        />
      </div>
    </div>
  );
}

export default App;