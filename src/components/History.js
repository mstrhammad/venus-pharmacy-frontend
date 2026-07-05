import React, { useEffect, useContext } from "react";
import Navbar from "./Navbar";
import Itemcontext from "../context/Itemcontext";
import "./History.css";
import { useNavigate } from "react-router-dom";

export default function History() {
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

  const purchasehistory = () => {
    Navigate({
      pathname: "/Purchasehistory",
    });
  };
  const salehistory = () => {
    Navigate({
      pathname: "/Salehistory",
    });
  };

  return (
    <>
      <Navbar />
      <div className="addtext">
        <h1>History</h1>
      </div>
      <div className="purchasecontainer innercontainer">
        <div className=" history-container  ">
          <div className="history-grid">
            <div className="add history-purchase" onClick={() => purchasehistory()}>
              Purchase History
            </div>
            <div className="show history-sale " onClick={() => salehistory()}>
              Sale History
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
