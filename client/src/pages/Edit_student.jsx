import { useState } from "react";
import { Link } from "react-router-dom";

function EditStudent() {
  const [student, setStudent] = useState({
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    mobile: "9876543210",
    course: "MERN Stack",
    age: "22",
    address: "Surat, Gujarat",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Student:", student);

    alert("Student Updated Successfully!");
  };

  const formGroup = {
    display: "flex",
    alignItems: "center",
    marginBottom: "15px",
  };

  const labelStyle = {
    width: "120px",
    fontWeight: "bold",
  };

  const inputStyle = {
    flex: 1,
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  };

  const buttonStyle = {
    marginLeft: "120px",
    padding: "10px 20px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #CFC7EF, #EBBBA7)",
  };

  const cardStyle = {
    width: "650px",
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Edit Student
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={formGroup}>
            <label style={labelStyle}>Name</label>
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              name="email"
              value={student.email}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Mobile</label>
            <input
              type="text"
              name="mobile"
              value={student.mobile}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Course</label>
            <input
              type="text"
              name="course"
              value={student.course}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Age</label>
            <input
              type="number"
              name="age"
              value={student.age}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={formGroup}>
            <label style={labelStyle}>Address</label>
            <textarea
              name="address"
              value={student.address}
              onChange={handleChange}
              style={{
                ...inputStyle,
                height: "80px",
              }}
            />
          </div>

          <button type="submit" style={buttonStyle}>
            Update Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditStudent;