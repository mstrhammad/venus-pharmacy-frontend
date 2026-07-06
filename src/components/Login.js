import React, { useRef, useContext } from "react";
import { useState } from "react";
import Itemcontext from "../context/Itemcontext";
import droplogo from "../Images/droplogo.png";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const context = useContext(Itemcontext);
  const Navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loginerror, setLoginerror] = useState("");
  const [addsucess, setAddsecess] = useState(false);

  const emailInput = useRef(null);
  const passwordInput = useRef(null);
  const addbtn = useRef(null);

  const loginbtn = async (e) => {
    e && e.preventDefault();

    if (!email || !password) {
      setError(true);
      setTimeout(() => setError(false), 1500);
      emailInput.current.focus();
      return;
    }

    try {
      const res = await api.post("/login", { email, password });
      const token = res.data.token || "authenticated";

      context.setToken(token);
      localStorage.setItem("token", token);

      setAddsecess(true);
      setEmail("");
      setPassword("");

      setTimeout(() => {
        setAddsecess(false);
        Navigate({ pathname: "/" });
      }, 600);
    } catch (err) {
      setLoginerror(err.response?.data?.message || "Incorrect Email & Password");
      setPassword("");
      setTimeout(() => setLoginerror(""), 2000);
      emailInput.current.focus();
    }
  };

  const handle = (event, nextInput) => {
    if (event.key === "Enter") {
      if (nextInput === addbtn) {
        loginbtn();
      } else {
        nextInput.current.focus();
      }
    }
  };

  return (
    <>
      <div className="login-header">
        <img className="droplogo" src={droplogo} alt="" />
        <h2 className="login-text">Venus Pharmacy</h2>
      </div>
      <div className="innercontainer login-innercontainer">
        <div className="login-middle">
          <div className="login">
            <h1>Login</h1>
          </div>
          <div className="login-inputs">
            <form action="" className="login-additem">
              <div>
                <br />
                <input className="login-innerinput" type="email" value={email} onKeyPress={(e) => handle(e, passwordInput)} ref={emailInput} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
              </div>
              <div>
                <br />
                <input className="login-innerinput" type="password" value={password} onKeyPress={(e) => handle(e, addbtn)} ref={passwordInput} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Password" />
              </div>

              <div>
                <br />
                <button type="button" className="btn btn-success login-btn" onClick={loginbtn} ref={addbtn}>
                  Login
                </button>
                {loginerror && <div className="adderror">{loginerror}</div>}
                {error && <div className="adderror">Please Fill Form</div>}
                {addsucess && <div className="sucess">Login Sucessfully</div>}
              </div>
              <p className="login-hint">Email & Password: mstrhammad0321@gmail.com / mstrhammad0321</p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
