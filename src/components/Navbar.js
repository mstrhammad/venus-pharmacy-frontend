import React from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import droplogo from "../Images/droplogo.png";
import "./Navbar.css";

export default function Navbar() {
  const Navigate = useNavigate();

  const logoutbtn = () => {
    localStorage.removeItem("token");
    Navigate({
      pathname: "/Login",
    });
  };

  const linkClass = ({ isActive }) => "nav-link" + (isActive ? " active-link" : "");

  return (
    <>
      <div className="navcolor">
        <nav className="navbar navbar-expand-lg custom-navbar-bg">
          <div className="container-fluid">
            <NavLink className="navbar-brand" to="/">
              <img className="navlogo" src={droplogo} alt="" />
              Venus Pharmacy
            </NavLink>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-home">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/">
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/Additem">
                    Add Medicines
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} to="/Showitem">
                    Show Medicines
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/purchaseitem">
                    Purchase Medicines
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/Saleitem">
                    Sale Medicines
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/Availableitem">
                    Available Medicines
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/History">
                    History
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "White" }} aria-current="page" to="/MedicineRecord">
                    Medicines Record
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={linkClass} style={{ color: "Red" }} aria-current="page" to="/Login" onClick={logoutbtn}>
                    Logout
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
