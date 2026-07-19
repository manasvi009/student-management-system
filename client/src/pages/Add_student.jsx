import { useState } from "react";

function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    age: "",
    address: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(student);

    alert("Student Added Successfully!");

    setStudent({
      name: "",
      email: "",
      mobile: "",
      course: "",
      age: "",
      address: "",
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "5px",
    fontSize: "16px",
    margin: "5px",
    border: "1px solid black",
    borderRadius: "10px",
    marginLeft: "20px"
  };

  const buttonStyle = {
    width: "150px",
    padding: "10px",
    background: "#9b6aef",
    color: "#fff",
    border: "none",
    fontSize: "15px",
    cursor: "pointer",
  };
  const labelStyle = {
  display: "block",
  marginBottom: "5px",
  marginTop: "5px",
  fontWeight: "bold",
  width: "60px"
};
const formGroup = {
  display: "flex",
  alignItems: "center",
  marginBottom: "5px",
  margin: "5px"
};

  return (
    
    <form onSubmit={handleSubmit} style={{  width: "600px",
  margin: "50px auto",
  padding: "30px",
  borderRadius: "15px",
  background: "linear-gradient(90deg, #CFC7EF 0%, #EBBBA7 100%)",
  boxShadow: "0 5px 15px rgba(0,0,0,0.2)",}}>
    
<h2>Add Student</h2>
  <div style={formGroup}>
    <label style={labelStyle}>Name</label>
    <input
      type="text"
      name="name"
      value={student.name}
      onChange={handleChange}
      style={inputStyle}
      required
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
      required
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
      required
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
      required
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
      required
    />
  </div>

  <div style={formGroup}>
    <label style={labelStyle}>Address</label>
    <textarea
      name="address"
      value={student.address}
      onChange={handleChange}
      style={{ ...inputStyle, height: "80px" }}
      required
    />
  </div>

  <button type="submit" style={buttonStyle}>
    Add Student
  </button>

</form>
  );
};

export default AddStudent;