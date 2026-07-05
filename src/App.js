import "./App.css";

import Home from "./components/Home";
import Additem from "./components/Additem";
import Showitem from "./components/Showitem";
import Purchaseitem from "./components/Purchaseitem";
import Saleitem from "./components/Saleitem";
import Availableitem from "./components/Availableitem";
import History from "./components/History";
import Purchasehistory from "./components/Purchasehistory";
import Salehistory from "./components/Salehistory";
import Medicinerecord from "./components/Medicinerecord";

import Login from "./components/Login";
import Itemcontext from "./context/Itemcontext";
import Updateitem from "./components/Updateitem";
import React, { useState } from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [meddata, setMeddata] = useState([]);

  const [purchasedata, setPurchasedata] = useState([]);
  const [editdata, setEditdata] = useState(null);
  const [token, setToken] = useState("");
  const contextvalue = { meddata, setMeddata, purchasedata, setPurchasedata, editdata, setEditdata, token, setToken };

  return (
    <>
      <Itemcontext.Provider value={contextvalue}>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Additem" element={<Additem />} />
            <Route path="/Showitem" element={<Showitem />} />
            <Route path="/Purchaseitem" element={<Purchaseitem />} />
            <Route path="/Saleitem" element={<Saleitem />} />
            <Route path="/Availableitem" element={<Availableitem />} />
            <Route path="/History" element={<History />} />
            <Route path="/Purchasehistory" element={<Purchasehistory />} />
            <Route path="/SaleHistory" element={<Salehistory />} />
            <Route path="/MedicineRecord" element={<Medicinerecord />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/UpdateItem" element={<Updateitem />} />
          </Routes>
        </Router>
      </Itemcontext.Provider>
    </>
  );
}

export default App;
