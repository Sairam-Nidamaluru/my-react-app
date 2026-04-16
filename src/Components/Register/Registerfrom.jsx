import React, {useState} from 'react';
import './Registerform.css';
import { Link, useNavigate } from 'react-router-dom';



function Registerform(){

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const navigate = useNavigate();
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
        const res = await fetch('http://localhost:5000/users', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (res.ok) {
            alert('User registered successfully!');
            setFormData({ username: '', email: '', password: '' });
            navigate('/login');
        } else {
            alert('Failed to register user.');
        }
        } catch (error) {
        console.error('Error:', error);
        alert('Error occurred while registering.');
        }
    };

    return(
            
        <div className='form-container'>
            <form onSubmit={handleSubmit}>
                <h2>Register Page</h2>
                <input type='text' name='username' placeholder='Username' value={formData.username} onChange={handleChange} required/>
                <input type='email' name='email' placeholder='Enter valid email' value={formData.email} onChange={handleChange} required />
                <input type='password' name='password' placeholder='Enter Password'value={formData.password} onChange={handleChange} required/>
                <button>Submit</button>
                <div>
                    <p>Already Register? <Link to="/login">Login</Link></p>     
                </div>
            </form>
        </div>
    )
}
export default Registerform;