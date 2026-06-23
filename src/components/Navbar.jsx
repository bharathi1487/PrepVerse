import "./Navbar.css";

function Navbar({showLogin, setShowLogin}) {
  return (
    <nav>

      <h1 className="logo">
        PrepVerse
      </h1>

      <div className="links">
        <h3>Home</h3>
        <h3>About</h3>
        <h3>Contact</h3>
      </div>

   <button
    className="login-btn"
     onClick={() => setShowLogin(!showLogin)}
>
   Login
  </button>

    </nav>
  );
}

export default Navbar;