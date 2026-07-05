import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Purchasehistory.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBackward, faEdit, faRemove } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Purchasehistory() {
  const Navigate = useNavigate();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [servererror, setServererror] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      Navigate({ pathname: "/login" });
      return;
    }
    loadPurchases();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPurchases = async () => {
    try {
      const res = await api.get("/purchases");
      setPurchases(res.data);
    } catch (err) {
      setServererror("Could not load purchase history. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const backwardbtn = () => {
    Navigate({ pathname: "/History" });
  };

  const editbtn = (item) => {
    Navigate("/Purchaseitem", { state: { editEntry: item } });
  };

  const dltbutton = async (id) => {
    if (!window.confirm("Delete this purchase record? Stock will be reverted.")) return;
    try {
      await api.delete(`/purchases/${id}`);
      setPurchases((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setServererror(err.response?.data?.message || "Could not delete record");
      setTimeout(() => setServererror(""), 2000);
    }
  };

  const totalAmount = purchases.reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const filtered = purchases.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <Navbar />
      <div className="innercontainer">
        <div className="purchasecontainer">
          <div className="purchasemed">
            <div className="backward" onClick={() => backwardbtn()}>
              <FontAwesomeIcon icon={faBackward} className="faBackward" />
            </div>
            <h4>Purchase History</h4>
          </div>
        </div>

        <div className="total-med">
          <p className="totalmed">
            Total Purchases: <h2 className="colored-numbers">{purchases.length}</h2>
          </p>
          <p className="totalmed">
            Total Amount Spent: <h2 className="colored-numbers">{totalAmount.toFixed(2)}</h2>
          </p>
        </div>

        <div className="search">
          <input
            type="search"
            placeholder="Search by medicine name"
            className="search1"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {servererror && <div className="adderror">{servererror}</div>}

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
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="purchase-emptydata">
                      No Data
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => (
                    <tr key={item.id}>
                      <td className="previous-date">{new Date(item.date).toLocaleString()}</td>
                      <td className="table-nameinput">
                        {item.name.charAt(0).toUpperCase() + item.name.slice(1).toLowerCase()}
                      </td>
                      <td className="table-mginput">{item.mg}mg</td>
                      <td className="table-qtyinput">{item.qty}</td>
                      <td className="table-priceinput">{item.price}</td>
                      <td className="table-disinput">{item.discount}</td>
                      <td className="table-amountinput">{item.amount}</td>
                      <td className="showbtn">
                        <td className="tdbutton" onClick={() => editbtn(item)}>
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
    </>
  );
}
