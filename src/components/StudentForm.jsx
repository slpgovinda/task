import { useState, useEffect } from "react";

function StudentForm({ addStudent, editStudent }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  useEffect(() => {
    if (editStudent) {
      setForm(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let errors = [];

    if (!form.name) errors.push("Name is required");
    if (!form.email) errors.push("Email is required");
    if (!form.age) errors.push("Age is required");

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    const emailPattern = /\S+@\S+\.\S+/;

    if (!emailPattern.test(form.email)) {
      alert("Invalid Email");
      return;
    }

    addStudent(form);

    setForm({
      name: "",
      email: "",
      age: ""
    });
  };

  return (

    <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-3">

      <input
        name="name"
        placeholder="Name"
        className="border p-2 rounded"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        className="border p-2 rounded"
        value={form.email}
        onChange={handleChange}
      />

      <input
        name="age"
        placeholder="Age"
        className="border p-2 rounded"
        value={form.age}
        onChange={handleChange}
      />

      <button
        type="submit"
        className="col-span-3 bg-blue-500 text-white p-2 rounded"
      >
        {editStudent ? "Update Student" : "Add Student"}
      </button>

    </form>
  );
}

export default StudentForm;