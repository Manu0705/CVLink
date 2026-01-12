import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "../styles/header.css";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
       
      <div className="header-left" onClick={() => navigate("/")}>
        <img src={logo} alt="" className="logo" />
        {/* </div> */}
        {/* <div className="header-left items-left"> */}
        <span className="font-semibold text-xl">CVLink</span>
      </div>

      <div className="header-right">
        <button className="login-btn" onClick={() => navigate("/login")}>
          Login
        </button>
        <button
          className="primary-btn"
          onClick={() => navigate("/resume-builder")}
        >
          Get Started
        </button>
      </div>
    </header>
  );
}
