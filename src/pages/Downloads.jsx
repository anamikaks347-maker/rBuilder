import React, { useEffect, useState } from "react";
import { FaArrowLeft, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

import {
  getAllHistoryApi,
  deleteHistoryById,
} from "../services/allApiServices";

function Downloads() {
  const [history, setHistory] = useState([]);

  // Get history
  const getHistory = async () => {
    try {
      const response = await getAllHistoryApi();

      console.log("HISTORY:", response);

      if (response.status === 200) {
        setHistory(response.data);
      }
    } catch (error) {
      console.log("GET HISTORY ERROR:", error);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    console.log("DELETE CLICKED");
    console.log("ID:", id);

    try {
      const response = await deleteHistoryById(id);

      console.log("DELETE RESPONSE:", response);

      if (response.status === 200) {
        console.log("Deleted successfully");

        // Remove immediately from screen
        setHistory((prev) =>
          prev.filter((item) => item.id !== id)
        );
      }
    } catch (error) {
      console.log("DELETE ERROR:", error);
    }
  };

  // Load history when page opens
  useEffect(() => {
    getHistory();
  }, []);

  return (
    <div
      style={{ minHeight: "60vh" }}
      className="container p-4"
    >
      <h2>Download History</h2>

      <Link
        to="/form"
        className="text-decoration-none text-dark me-3"
      >
        <FaArrowLeft /> Back
      </Link>

      {history.length > 0 ? (
        <div className="row mt-4">
          {history.map((item) => (
            <div
              className="col-md-4 mb-3"
              key={item.id}
            >
              <div className="card shadow">

                <img
                  src={item.picture}
                  alt="resume"
                  className="card-img-top"
                  style={{
                    height: "350px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">

                  <h6>
                    Reviewed at : {item.datetime}
                  </h6>

                <button
  type="button"
  className="btn btn-danger mt-2"
  onClick={() => {
    console.log("BUTTON CLICKED");
    console.log("ITEM ID:", item.id);
    handleDelete(item.id);
  }}
>
  <FaTrash /> Delete
</button>

                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h4 className="text-center text-danger mt-5">
          No History Available!!
        </h4>
      )}
    </div>
  );
}

export default Downloads;