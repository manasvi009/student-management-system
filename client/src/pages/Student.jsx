import { useState } from "react";
import { Link } from "react-router-dom";

function StudentList() {
  const [search, setSearch] = useState("");

  const [students] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      mobile: "9876543210",
      course: "MERN Stack",
      age: 22,
      address: "Surat",
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya@gmail.com",
      mobile: "9876543211",
      course: "AI & ML",
      age: 21,
      address: "Ahmedabad",
    },
    {
      id: 3,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      mobile: "9876543212",
      course: "Data Science",
      age: 23,
      address: "Vadodara",
    },
  ]);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #CFC7EF, #EBBBA7)",
    padding: "40px",
  };

  const cardStyle = {
    maxWidth: "1100px",
    margin: "auto",
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thtd = {
    border: "1px solid #ddd",
    padding: "10px",
    textAlign: "center",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Student List
        </h2>

        <input
          type="text"
          placeholder="Search by student name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        <table style={tableStyle}>
          <thead>
            <tr style={{ background: "#2563eb", color: "#fff" }}>
              <th style={thtd}>ID</th>
              <th style={thtd}>Name</th>
              <th style={thtd}>Email</th>
              <th style={thtd}>Mobile</th>
              <th style={thtd}>Course</th>
              <th style={thtd}>Age</th>
              <th style={thtd}>Address</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td style={thtd}>{student.id}</td>
                  <td style={thtd}>{student.name}</td>
                  <td style={thtd}>{student.email}</td>
                  <td style={thtd}>{student.mobile}</td>
                  <td style={thtd}>{student.course}</td>
                  <td style={thtd}>{student.age}</td>
                  <td style={thtd}>{student.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td style={thtd} colSpan="7">
                  No Student Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentList;