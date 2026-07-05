import React, { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Itemcontext from "../context/Itemcontext";
import Header from "../components/Header";
import "./Home.css";

export default function Home() {
  const context = useContext(Itemcontext);
  const Navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      console.log("tokenhome:", context.token);
      Navigate({
        pathname: "/login",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addbtn = () => {
    Navigate({
      pathname: "/Additem",
    });
  };
  const showbtn = () => {
    Navigate({
      pathname: "/Showitem",
    });
  };
  const purchasebtn = () => {
    Navigate({
      pathname: "/Purchaseitem",
    });
  };
  const salebtn = () => {
    Navigate({
      pathname: "/Saleitem",
    });
  };
  const availablebtn = () => {
    Navigate({
      pathname: "/Availableitem",
    });
  };
  const historybtn = () => {
    Navigate({
      pathname: "/History",
    });
  };
  const medicinebtn = () => {
    Navigate({
      pathname: "/Medicinerecord",
    });
  };

  return (
    <>
      <Header />
      <div className="innercontainer home-container">
        <div className="grid">
          <div className="add" onClick={() => addbtn()}>
            Add Medicines
          </div>
          <div className="show" onClick={() => showbtn()}>
            Show Medicine
          </div>
          <div className="purchase" onClick={() => purchasebtn()}>
            Purchase Medicines
          </div>
          <div className="sale" onClick={() => salebtn()}>
            Sale Medicines
          </div>
          <div className="available" onClick={() => availablebtn()}>
            Available Medicines
          </div>
          <div className="history" onClick={() => historybtn()}>
            History
          </div>
          <div className="graph" onClick={() => medicinebtn()}>
            Medicines Record
          </div>
          <div className="temp">Temp Bills</div>
        </div>
      </div>
    </>
  );
}
