import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    studentName: "",
    programme: "",
    enrollmentStatus: "Pending"
  });

  const API =
    "http://localhost:5132/api/students";

  const loadStudents = async () => {
    const result = await axios.get(API);
    setStudents(result.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const registerStudent = async () => {
    await axios.post(API, formData);

    setFormData({
      studentName: "",
      programme: "",
      enrollmentStatus: "Pending"
    });

    loadStudents();
  };

  const updateStatus = async (student) => {

    const updated = {
      ...student,
      enrollmentStatus:
        student.enrollmentStatus === "Pending"
          ? "Active"
          : "Pending"
    };

    await axios.put(
      `${API}/${student.id}`,
      updated
    );

    loadStudents();
  };

  const deleteStudent = async (id) => {

    await axios.delete(`${API}/${id}`);

    loadStudents();
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Student Enrollment Management System
      </h1>

      <div className="bg-white shadow p-4 rounded mb-6">

        <input
          className="border p-2 mr-2"
          placeholder="Student Name"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
        />

        <input
          className="border p-2 mr-2"
          placeholder="Programme"
          name="programme"
          value={formData.programme}
          onChange={handleChange}
        />

        <select
          className="border p-2 mr-2"
          name="enrollmentStatus"
          value={formData.enrollmentStatus}
          onChange={handleChange}
        >
          <option>Pending</option>
          <option>Active</option>
        </select>

        <button
          onClick={registerStudent}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Register Student
        </button>

      </div>

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">
            <th>Name</th>
            <th>Programme</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.studentName}</td>

              <td>{student.programme}</td>

              <td>
                <span
                  className={
                    student.enrollmentStatus === "Active"
                      ? "bg-green-500 text-white px-2 py-1 rounded"
                      : "bg-orange-500 text-white px-2 py-1 rounded"
                  }
                >
                  {student.enrollmentStatus}
                </span>
              </td>

              <td>

                <button
                  onClick={() =>
                    updateStatus(student)
                  }
                  className="bg-yellow-500 text-white px-2 py-1 mr-2 rounded"
                >
                  Update
                </button>

                <button
                  onClick={() =>
                    deleteStudent(student.id)
                  }
                  className="bg-red-500 text-white px-2 py-1 rounded"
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

export default App;