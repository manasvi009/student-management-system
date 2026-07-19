import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Student Management System</h1>

      <p>Welcome to the Student Management System.</p>

<Link to="/add-student">
      <button
        style={{
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "Pointer",
          marginTop: "20px",
        }}
      >
        Add Student
      </button>
</Link>

<Link to= "/edit-student">
      <button
             style={{padding: "10px 20px",
                background: "Green",
                color: "White",
                borderRadius: "5px",
                cursor: "Arrow",
                marginTop: "20px",
                marginLeft: "20px",
             }}>
        Edit Student
      </button>
</Link>

<Link to= "delete-student">
           <button
             style={{padding: "10px 20px",
                background: "Red",
                color: "White",
                borderRadius: "5px",
                cursor: "Arrow",
                marginTop: "20px",
                marginLeft: "20px",
             }}>
        Delete Student
      </button>
</Link>

<link to = "list-student">
           <button
             style={{padding: "10px 20px",
                background: "orange",
                color: "White",
                borderRadius: "5px",
                cursor: "Arrow",
                marginTop: "20px",
                marginLeft: "20px",
             }}>
        List Student
      </button>
</link>
    </div>
  );
}

export default Home;