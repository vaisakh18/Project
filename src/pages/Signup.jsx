import './css/Signup.css'
import { Link } from 'react-router-dom'

export default function Signup() {
  return (
    <div className='container'>
      <input type="text" placeholder='username' />
      <input type="email" placeholder='email'/>
      <input type="password" placeholder='password' />
      <br />
    
      <button>SignUp</button>
      <p>
        Already have an account? <Link to="/login" style={{color:'white'}}>Login</Link>
      </p>
    </div>
  )
}
