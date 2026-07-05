import React, { useEffect, useContext, useState } from "react";
import Navbar from "./Navbar";
import Itemcontext from "../context/Itemcontext";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "./Medicinerecord.css";

export default function Medicinerecord() {
  const context = useContext(Itemcontext);
  const Navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [totalPurchaseAmount, setTotalPurchaseAmount] = useState(0);
  const [totalSaleAmount, setTotalSaleAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      Navigate({ pathname: "/login" });
      return;
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadAll = async () => {
    try {
      const [medRes, purRes, saleRes] = await Promise.all([
        api.get("/medicines"),
        api.get("/purchases"),
        api.get("/sales"),
      ]);
      setMedicines(medRes.data);
      context.setMeddata(medRes.data);
      setTotalPurchaseAmount(purRes.data.reduce((sum, p) => sum + Number(p.amount || 0), 0));
      setTotalSaleAmount(saleRes.data.reduce((sum, s) => sum + Number(s.amount || 0), 0));
    } catch (err) {
      // silently ignore, page will just show zeros
    } finally {
      setLoading(false);
    }
  };

  const totalMedicines = medicines.length;
  const availableMedicines = medicines.filter((m) => Number(m.quantity || 0) > 0).length;
  const totalStockAmount = medicines.reduce((sum, m) => sum + Number(m.price || 0) * Number(m.quantity || 0), 0);
  const profit = totalSaleAmount - totalPurchaseAmount;

  return (
    <>
      <Navbar />
      <div className="addtext">
        <h3>Medicines Record</h3>
      </div>
      <div className="innercontainer">
        <div className="purchasecontainer"></div>
        {loading ? (
          <p style={{ textAlign: "center" }}>Loading...</p>
        ) : (
          <div className="med-record">
            <div className="total-medrecord">
              <h4>
                {" "}
                Total Medicines <h2 className="totalmed-number"> {totalMedicines}</h2>
              </h4>
            </div>
            <div className="total-medrecord">
              <h4>Available Medicines</h4>
              <div className="availablemed-number">
                <h1 className="availtotalmed-number"> {availableMedicines}</h1>
                <div>
                  <h6 className="record-totalamount">Total Stock Value</h6>
                  <h3 className="totalamount-number"> {totalStockAmount.toFixed(2)}</h3>
                </div>
              </div>
            </div>
            <div className="total-medrecord">
              <h4>Total Profit</h4>
              <h2 className="totalmed-number"> {profit.toFixed(2)}</h2>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
