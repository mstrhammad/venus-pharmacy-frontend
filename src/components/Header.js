import React, { useContext } from "react";
import droplogo from "../Images/droplogo.png";
import { useNavigate } from "react-router-dom";
import Itemcontext from "../context/Itemcontext";

export default function Header() {
  const Navigate = useNavigate();
  const context = useContext(Itemcontext);

  const logoutbtn = () => {
    localStorage.removeItem("token");
    console.log("tokenbtn", context.token);
    Navigate({
      pathname: "/Login",
    });
  };

  return (
    <>
      <div className="header">
        <img className="droplogo" src={droplogo} alt="" />
        <h2 className="text">Venus Pharmacy</h2>
        <div className="logoutbtn" onClick={logoutbtn}>
          Logout
        </div>
      </div>
    </>
  );
}
