import React, { useState, useContext, useEffect, useRef } from "react";
import Itemcontext from "../context/Itemcontext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Updateitem() {
  const context = useContext(Itemcontext);
  const Navigate = useNavigate();

  const [name, setName] = useState("");
  const [mg, setMg] = useState("");
  const [price, setPrice] = useState("");

  const nameInput = useRef(null);
  const mgInput = useRef(null);
  const priceInput = useRef(null);
  const addmed = useRef(null);
  const [error, setError] = useState(false);
  const [addsucess, setAddsecess] = useState(false);
  const [servererror, setServererror] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      Navigate({ pathname: "/login" });
      return;
    }
    if (!context.editdata) {
      Navigate({ pathname: "/Showitem" });
      return;
    }
    setName(context.editdata?.name);
    setMg(context.editdata?.mg);
    setPrice(context.editdata?.price);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleKeyPress = (event, nextInput) => {
    if (event.key === "Enter") {
      nextInput.current.focus();
    }
  };

  const updatebtn = async (e) => {
    e.preventDefault();
    if (!name || !mg || !price) {
      setError(true);
      setTimeout(() => setError(false), 1000);
      nameInput.current.focus();
      return;
    }

    try {
      const res = await api.put(`/medicines/${context.editdata.id}`, { name, mg, price });
      context.setMeddata(context.meddata.map((elem) => (elem.id === res.data.id ? res.data : elem)));
      setAddsecess(true);
      context.setEditdata(null);
      setTimeout(() => {
        setAddsecess(false);
        Navigate({ pathname: "/showitem" });
      }, 800);
    } catch (err) {
      setServererror(err.response?.data?.message || "Could not update medicine");
      setTimeout(() => setServererror(""), 2000);
    }
  };

  return (
    <>
      <Navbar />
      <h2 className="addtext">Update Medicines</h2>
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
              type="text"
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
            <button type="button" onClick={updatebtn} className="  btn btn-success" ref={addmed}>
              Update Medicine
            </button>
            {error && <div className="adderror">Please Fill Form</div>}
            {servererror && <div className="adderror">{servererror}</div>}
            {addsucess && <div className="sucess">Medicine Update Successfully</div>}
          </div>
        </form>
      </div>
    </>
  );
}
