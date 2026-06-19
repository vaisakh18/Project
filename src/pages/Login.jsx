import './css/Login.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import * as z from "zod";

const loginSchema = z.object({
  email: z
    .string()
    .min(1,"Email is required")
    .email("Please enter a valid email"),

  password: z
    .string()
    .min(1,"Password is required"),
});

export default function Login() {

  const navigate = useNavigate(); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const result = loginSchema.safeParse({
      email,
      password,
    });

    if(!result.success) {
      setError(result.error.issues[0].message);
      return
    }

    try {
      const response = await axios.post("https://sample-e-1.onrender.com/login", {
        email,
        password
      });

      const { token } = response.data;
      setSuccess('Login Successful');
      localStorage.setItem('token', token);

      navigate('/');

    } catch (err) {
      setError(
        err.response?.data?.message || 'An error occurred during login'
      );
    }
  };

  return (
    <div className='container'>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <input 
            type="email"
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Email"
          />

          <input 
            type="password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Password"
          />

          <button type='submit'>Login</button>
        </div>
      </form>

      {/* messages */}
      {error && <p style={{color: 'red'}}>{error}</p>}
      {success && <p style={{color: 'green'}}>{success}</p>}

      <p>
        Don't have an account? <Link to="/signup" style={{color:'white'}}>SignUp</Link>
      </p>
    </div>
  )
}