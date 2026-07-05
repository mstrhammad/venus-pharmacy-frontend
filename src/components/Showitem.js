import React, { useEffect, useContext, useState } from "react";
import Itemcontext from "../context/Itemcontext";
import Navbar from "../components/Navbar";
import "./Show.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { faRemove } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Showitem() {
  const context = useContext(Itemcontext);
  const Navigate = useNavigate();
  const [search, setSearch] = useState("");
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

  const dltbutton = async (id) => {
    if (!window.confirm("Delete this medicine?")) return;
    try {
      await api.delete(`/medicines/${id}`);
      context.setMeddata(context.meddata.filter((item) => item.id !== id));
    } catch (err) {
      setServererror(err.response?.data?.message || "Could not delete medicine");
      setTimeout(() => setServererror(""), 2000);
    }
  };

  const editbtn = (item) => {
    context.setEditdata(item);
    Navigate({ pathname: `/Updateitem` });
  };

  const filteredData = (context?.meddata || []).filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalMedicines = context?.meddata?.length || 0;

  return (
    <>
      <Navbar />

      <div className="innercontainer">
        <div className="showmed">
          <h4>Show Medicines</h4>
        </div>
        <div className="total-med">
          <p className="totalmed">
            Total Medicines: <h2 className="colored-numbers"> {totalMedicines}</h2>
          </p>
        </div>

        <div className="search">
          <input
            type="search"
            placeholder="Search"
            className="search1"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {servererror && <div className="adderror">{servererror}</div>}
        <div className="showtable-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th className="showbtn">Edit</th>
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
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan="8" className="show-emptydata">
                    No Data
                  </td>
                </tr>
              ) : (
                filteredData.map((elem) => (
                  <tr key={elem.id}>
                    <td className="show-name">
                      {elem.name.charAt(0).toUpperCase() + elem.name.slice(1).toLowerCase()}
                      <span className="mg">{elem.mg}mg</span>
                    </td>

                    <td>{elem.price}</td>
                    <td>{elem.quantity ?? 0}</td>
                    <td className="showbtn">
                      <td className="tdbutton" onClick={() => editbtn(elem)}>
                        <FontAwesomeIcon icon={faEdit} style={{ fontSize: "24px", color: "green" }} />
                      </td>
                    </td>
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
