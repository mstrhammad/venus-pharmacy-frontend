import React, { useContext, useEffect, useState } from "react";
import Itemcontext from "../context/Itemcontext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Availableitem.css";
import api from "../api";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRemove } from "@fortawesome/free-solid-svg-icons";

export default function Availableitem() {
  const context = useContext(Itemcontext);
  const Navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [servererror, setServererror] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      Navigate({ pathname: "/login" });
      return;
    }
    loadMedicines();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMedicines = async () => {
    try {
      const res = await api.get("/medicines");
      context.setMeddata(res.data);
    } catch (err) {
      setServererror("Could not load medicines. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const availableItems = (context?.meddata || []).filter((item) => Number(item.quantity || 0) > 0);

  const totalAmount = availableItems.reduce(
    (total, elem) => total + Number(elem.price || 0) * Number(elem.quantity || 0),
    0
  );

  const dltbutton = async (id) => {
    if (!window.confirm("Delete this medicine from the catalog?")) return;
    try {
      await api.delete(`/medicines/${id}`);
      context.setMeddata(context.meddata.filter((item) => item.id !== id));
    } catch (err) {
      setServererror(err.response?.data?.message || "Could not delete medicine");
      setTimeout(() => setServererror(""), 2000);
    }
  };

  const totalMedicines = availableItems.length;

  return (
    <>
      <Navbar />
      <div className="innercontainer">
        <div className="showmed">
          <h4>Available Medicines</h4>
        </div>
        <div className="sale-total-med">
          <p className="totalmed">
            Total Medicines: <h2 className="total-colored-numbers"> {totalMedicines}</h2>
            Total Amount: <h2 className="colored-numbers"> {totalAmount.toFixed(2)}</h2>
          </p>
        </div>

        {servererror && <div className="adderror">{servererror}</div>}

        <div className="showtable-container">
          <table>
            <thead>
              <tr>
                <th className="avail-txt">Name</th>
                <th className="avail-txt">Qty</th>
                <th className="avail-txt">Price</th>
                <th className="avail-txt">Amount</th>
                <th className="delbtn">Delete</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="show-emptydata">
                    Loading...
                  </td>
                </tr>
              ) : availableItems.length === 0 ? (
                <tr>
                  <td colSpan="8" className="show-emptydata">
                    No Data
                  </td>
                </tr>
              ) : (
                availableItems.map((elem) => (
                  <tr key={elem.id}>
                    <td className="avail-name">
                      {elem.name}
                      <span className="mg">{elem.mg}mg</span>
                    </td>
                    <td className="avail-qty">{elem.quantity}</td>
                    <td>{elem.price}</td>
                    <td>{(Number(elem.price) * Number(elem.quantity)).toFixed(2)}</td>
                    <td className="showbtn">
                      <td className="tdbutton" onClick={() => dltbutton(elem.id)}>
                        <FontAwesomeIcon icon={faRemove} className="faRemove" />
                      </td>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
