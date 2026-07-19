import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddStudent from "./pages/Add_student";
import EditStudent from "./pages/Edit_student";
import DeleteStudent from "./pages/Delete_student";
import StudentList from "./pages/Student";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/list-student" element={<StudentList />} />
       <Route path="/add-student" element={<AddStudent />} />
       <Route path="/edit-student" element={<EditStudent />} />
       <Route path="/delete-student" element={<DeleteStudent />} />
    </Routes>
  );
}

export default App;