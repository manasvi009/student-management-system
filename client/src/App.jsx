import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddStudent from "./pages/Add_student";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
       <Route path="/add-student" element={<AddStudent />} />
    </Routes>
  );
}

export default App;