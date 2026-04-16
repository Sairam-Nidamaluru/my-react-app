import React, { useState } from "react";
import "./Loginform.css"; 
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

function Loginform() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/users");
    const users = await res.json();

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      alert("Login successful!");
      sessionStorage.setItem("user", JSON.stringify(user));
      navigate('/Home');
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="login-container">
        <form onSubmit={handleLogin} className="login-form">
            <h2>Login</h2>
            <input className="input-field" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required/>
            <input className="input-field" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required/>
            <button type="submit" className="login-button">Login</button>
            <span className='go-to-register-page'>Create Account: <Link to="/" style={{textDecoration:'none'}}>Register</Link></span>
       
        </form>
       
    </div>
  );
}
export default Loginform;
