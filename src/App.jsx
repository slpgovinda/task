import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import SearchBar from "./components/SearchBar";

function App() {

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [editStudent, setEditStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Save to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {

    setLoading(true);

    setTimeout(() => {

      if (editStudent) {

        setStudents(
          students.map((s) =>
            s.id === editStudent.id ? { ...student, id: s.id } : s
          )
        );

        setEditStudent(null);

      } else {

        setStudents([...students, { ...student, id: Date.now() }]);

      }

      setLoading(false);

    }, 800);
  };

  const deleteStudent = (id) => {

    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }

  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">

        <h1 className="text-2xl font-bold mb-6">
          Student Management System
        </h1>

        {loading && (
          <p className="text-blue-500 mb-4">Processing...</p>
        )}

        <StudentForm
          addStudent={addStudent}
          editStudent={editStudent}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StudentTable
          students={filteredStudents}
          setEditStudent={setEditStudent}
          deleteStudent={deleteStudent}
        />

      </div>

    </div>

  );
}

export default App;