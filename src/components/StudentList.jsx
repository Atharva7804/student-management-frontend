import React, { useEffect, useState } from 'react';
import api from '../services/api';
import StudentForm from './StudentForm';
import DeleteModal from './DeleteModal';
import { toast } from 'react-toastify';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const fetchStudents = async () => {
    const res = await api.get('/students');
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async () => {
    await api.delete(`/students/${selectedStudent.student_id}`);
    toast.success('Student deleted');
    setShowDelete(false);
    fetchStudents();
  };

  return (
    <>
      <button onClick={() => { setSelectedStudent(null); setShowForm(true); }}>
        Add Student
      </button>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Percentage</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(stu => (
            <tr key={stu.student_id}>
              <td>{stu.name}</td>
              <td>{stu.email}</td>
              <td>{stu.overall_marks}</td>
              <td>{stu.percentage}</td>
              <td>{stu.age}</td>
              <td>
                <button onClick={() => { setSelectedStudent(stu); setShowForm(true); }}>
                  Edit
                </button>
                <button onClick={() => { setSelectedStudent(stu); setShowDelete(true); }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <StudentForm
          student={selectedStudent}
          onClose={() => setShowForm(false)}
          refresh={fetchStudents}
        />
      )}

      {showDelete && (
        <DeleteModal
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </>
  );
}

export default StudentList;
