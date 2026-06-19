import { Link } from "react-router-dom";
import './components-css/navbar.css';

export default function Navbar() {
  return (
    <div className="nav">
      <div className="leftSection">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/help">Help</Link>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}