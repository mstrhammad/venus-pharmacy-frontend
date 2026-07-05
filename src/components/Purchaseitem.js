import React, { useEffect, useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Itemcontext from "../context/Itemcontext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import Navbar from "../components/Navbar";
import api from "../api";
import "./Purchaseitem.css";

import { faRemove } from "@fortawesome/free-solid-svg-icons";

export default function Purchaseitem() {
  const Navigate = useNavigate();
  const location = useLocation();

  const context = useContext(Itemcontext);
  const currentDate = new Date();
  const option = { weekday: "long", year: "numeric", month: "long", day: "numeric" };

  const [medicines, setMedicines] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  const [medicineId, setMedicineId] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      Navigate({ pathname: "/login" });
      return;
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (location.state?.editEntry) {
      startEdit(location.state.editEntry);
    }
    // eslint-disable-next-line
  }, [location.state]);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [medRes, purRes] = await Promise.all([api.get("/medicines"), api.get("/purchases")]);
      setMedicines(medRes.data);
      context.setMeddata(medRes.data);
      setPurchases(purRes.data);
    } catch (err) {
      setFormError("Could not load data. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const onMedicineChange = (id) => {
    setMedicineId(id);
    const med = medicines.find((m) => String(m.id) === String(id));
    if (med) setPrice(med.price);
  };

  const resetForm = () => {
    setMedicineId("");
    setQty("");
    setPrice("");
    setDiscount("");
    setEditingId(null);
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setMedicineId(item.medicineId);
    setQty(item.qty);
    setPrice(item.price);
    setDiscount(item.discount);
  };

  const submitPurchase = async (e) => {
    e.preventDefault();
    if (!medicineId || !qty || !price) {
      setFormError("Please select a medicine and fill Qty and Price");
      setTimeout(() => setFormError(""), 2000);
      return;
    }

    const payload = { medicineId, qty, price, discount: discount || 0 };

    try {
      if (editingId) {
        const res = await api.put(`/purchases/${editingId}`, payload);
        setPurchases((prev) => prev.map((p) => (p.id === editingId ? res.data.purchase : p)));
      } else {
        const res = await api.post("/purchases", payload);
        setPurchases((prev) => [res.data.purchase, ...prev]);
      }
      const medRes = await api.get("/medicines");
      setMedicines(medRes.data);
      context.setMeddata(medRes.data);
      resetForm();
    } catch (err) {
      setFormError(err.response?.data?.message || "Something went wrong");
      setTimeout(() => setFormError(""), 2500);
    }
  };

  const dltbutton = async (id) => {
    if (!window.confirm("Delete this purchase record? Stock will be reverted.")) return;
    try {
      await api.delete(`/purchases/${id}`);
      setPurchases((prev) => prev.filter((p) => p.id !== id));
      const medRes = await api.get("/medicines");
      setMedicines(medRes.data);
      context.setMeddata(medRes.data);
      if (editingId === id) resetForm();
    } catch (err) {
      setFormError(err.response?.data?.message || "Could not delete record");
      setTimeout(() => setFormError(""), 2000);
    }
  };

  const amountPreview =
    qty && price ? (Number(qty) * Number(price) * (1 - (Number(discount) || 0) / 100)).toFixed(2) : "0.00";

  return (
    <>
      <div className="page-container">
        <Navbar />
        <div className="innercontainer">
          <div className="purchasecontainer">
            <div className="purchasemed">
              <h4>Purchase Medicines</h4>
              <p className="purchaseDate">({currentDate.toLocaleDateString("en-US", option)})</p>
            </div>
            <form className="purchase-inputs" onSubmit={submitPurchase}>
              <br />

              <div className="allpurchaseinput">
                <select className="nameinput" value={medicineId} onChange={(e) => onMedicineChange(e.target.value)}>
                  <option value="">Select Medicine</option>
                  {medicines.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.mg}mg) - Stock: {m.quantity ?? 0}
                    </option>
                  ))}
                </select>
                <input
                  className="qtyinput"
                  type="number"
                  placeholder="Qty"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
                <input
                  className="priceinput"
                  type="number"
                  placeholder="Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <input
                  className="disinput"
                  type="number"
                  placeholder="%"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
                <button className="purchasebtn" type="submit">
                  {editingId ? "Update" : "Purchase"}
                </button>
                {editingId && (
                  <button type="button" className="purchasebtn" onClick={resetForm} style={{ background: "#6c757d" }}>
                    Cancel
                  </button>
                )}
              </div>
              <p className="purchaseDate">Amount: {amountPreview}</p>
              {formError && <div className="adderror">{formError}</div>}
            </form>
          </div>

          <div className="table-container">
            <div className="table-overflow">
              <table className="purchase-table">
                <thead>
                  <tr className="purchase-txt">
                    <th className="previous-date">Date</th>
                    <th className="table-nameinput">Name</th>
                    <th className="table-mginputtxt">MG</th>
                    <th className="table-qtyinput">Qty</th>
                    <th className="table-priceinput">Price</th>
                    <th className="table-disinput">%dis</th>
                    <th className="table-amountinput">Amount</th>
                    <th className="showbtn">Edit</th>
                    <th className="delbtn">Delete</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="9" className="purchase-emptydata">
                        Loading...
                      </td>
                    </tr>
                  ) : purchases.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="purchase-emptydata">
                        No Data
                      </td>
                    </tr>
                  ) : (
                    purchases.map((item) => (
                      <tr key={item.id}>
                        <td className="previous-date">{new Date(item.date).toLocaleDateString()}</td>
                        <td className="table-nameinput">{item.name.charAt(0).toUpperCase() + item.name.slice(1).toLowerCase()}</td>
                        <td className="table-mginput">{item.mg}mg</td>
                        <td className="table-qtyinput">{item.qty}</td>
                        <td className="table-priceinput">{item.price}</td>
                        <td className="table-disinput">{item.discount}</td>
                        <td className="table-amountinput">{item.amount}</td>
                        <td className="showbtn">
                          <td className="tdbutton" onClick={() => startEdit(item)}>
                            <FontAwesomeIcon icon={faEdit} style={{ fontSize: "24px", color: "green" }} />
                          </td>
                        </td>
                        <td className="showbtn">
                          <td className="tdbutton" onClick={() => dltbutton(item.id)}>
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
        </div>
      </div>
    </>
  );
}
