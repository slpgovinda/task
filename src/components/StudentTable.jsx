import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function StudentTable({ students, setEditStudent, deleteStudent }) {

  const exportExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const data = new Blob([excelBuffer]);

    saveAs(data, "students.xlsx");

  };

  return (

    <div className="mt-6">

      <button
        onClick={exportExcel}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
      >
        Download Excel
      </button>

      <table className="w-full border">

        <thead className="bg-gray-200">

          <tr>

            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Age</th>
            <th className="p-2 border">Actions</th>

          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td className="p-2 border">{student.name}</td>
              <td className="p-2 border">{student.email}</td>
              <td className="p-2 border">{student.age}</td>

              <td className="p-2 border space-x-2">

                <button
                  onClick={() => setEditStudent(student)}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default StudentTable;