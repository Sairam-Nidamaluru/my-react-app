import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';


function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Portfolio</h2>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/">Projects</Link>
        <Link to="/">Skills</Link>
        <Link to="/">Contact</Link>
        <Link to="/login">Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;


{/* <html>
   <head></head>
   <body>
    <div>
      <Nav>

      </Nav>
      <section></section>
      <footer></footer>
    </div>
   </body>
</html> */}

