import { useState } from "react";
import { Link } from "react-router-dom";

function DeleteStudent() {
  const [studentId, setStudentId] = useState("");

  const handleDelete = (e) => {
    e.preventDefault();

    if (studentId === "") {
      alert("Please enter Student ID");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete Student ID: ${studentId}?`
    );

    if (confirmDelete) {
      console.log("Deleted Student ID:", studentId);

      alert("Student Deleted Successfully!");

      setStudentId("");
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #CFC7EF, #EBBBA7)",
  };

  const cardStyle = {
    width: "500px",
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    background: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center" }}>Delete Student</h2>

        <form onSubmit={handleDelete}>
          <label style={{ fontWeight: "bold" }}>Student ID</label>

          <input
            type="text"
            placeholder="Enter Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Delete Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default DeleteStudent;