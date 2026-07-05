import React, { useEffect, useContext, useRef } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Itemcontext from "../context/Itemcontext";
import Navbar from "../components/Navbar";
import api from "../api";
import "./Additem.css";

export default function Additem() {
  const Navigate = useNavigate();

  const [name, setName] = useState("");
  const [mg, setMg] = useState("");
  const [price, setPrice] = useState("");
  const context = useContext(Itemcontext);
  const [error, setError] = useState(false);
  const [addsucess, setAddsecess] = useState(false);
  const [servererror, setServererror] = useState("");

  const nameInput = useRef(null);
  const mgInput = useRef(null);
  const priceInput = useRef(null);
  const addmed = useRef(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      Navigate({ pathname: "/login" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addbtn = async (e) => {
    e.preventDefault();
    if (!name || !mg || !price) {
      setError(true);
      setTimeout(() => setError(false), 1000);
      nameInput.current.focus();
      return;
    }

    try {
      const res = await api.post("/medicines", { name, mg, price });
      context.setMeddata([...context.meddata, res.data]);
      setName("");
      setMg("");
      setPrice("");
      setAddsecess(true);
      setTimeout(() => setAddsecess(false), 1000);
    } catch (err) {
      setServererror(err.response?.data?.message || "Something went wrong");
      setTimeout(() => setServererror(""), 2000);
    }
    nameInput.current.focus();
  };

  const handleKeyPress = (event, nextInput) => {
    if (event.key === "Enter") {
      nextInput.current.focus();
    }
  };

  return (
    <>
      <Navbar />
      <h2 className="addtext">Add Medicines</h2>
      <div className="innercontainer">
        <form action="" className="additem">
          <div>
            <label htmlFor="">
              <b className="inputs-txt">Name</b>
            </label>
            <br />

            <input
              className="input"
              type="text"
              placeholder="Enter Medicine"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, mgInput)}
              ref={nameInput}
            />
          </div>

          <div className="form-name">
            <label htmlFor="">
              <b className="inputs-mgtxt">Mg</b>
            </label>
            <br />
            <input
              className="input"
              type="number"
              placeholder="Enter MG"
              value={mg}
              onChange={(e) => setMg(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, priceInput)}
              ref={mgInput}
            />
          </div>
          <div>
            <label htmlFor="">
              <b className="inputs-pricetxt">Price</b>
            </label>
            <br />
            <input
              className="input"
              type="number"
              placeholder="Enter Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, addmed)}
              ref={priceInput}
            />
          </div>
          <div>
            <br />
            <button type="button" onClick={addbtn} className="  btn btn-success" ref={addmed}>
              Add Medicine
            </button>
            {error && <div className="adderror">Please Fill Form</div>}
            {servererror && <div className="adderror">{servererror}</div>}
            {addsucess && <div className="sucess">Medicine Add Successfully</div>}
          </div>
        </form>
      </div>
    </>
  );
}
