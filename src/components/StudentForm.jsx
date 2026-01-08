import React, { useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

function StudentForm({ student, onClose, refresh }) {
  const [form, setForm] = useState({
    name: student?.name || '',
    email: student?.email || '',
    overall_marks: student?.overall_marks || '',
    age: student?.age || ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!form.name.trim()) {
  toast.error("Name is required");
  return;
}

if (!form.email.trim()) {
  toast.error("Email is required");
  return;
}

if (!isValidEmail(form.email)) {
  toast.error("Please enter a valid email address");
  return;
}

if (form.overall_marks < 0 || form.overall_marks > 500) {
  toast.error("Marks must be between 0 and 500");
  return;
}

if (form.age <= 0) {
  toast.error("Age must be a positive number");
  return;
}

    if (student) {
      await api.put(`/students/${student.student_id}`, form);
      toast.success('Student updated');
    } else {
      await api.post('/students', form);
      toast.success('Student added');
    }

    refresh();
    onClose();
  };
  const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

  return (
    <div className="modal">
  <div className="modal-content">
    <h3>{student ? "Edit Student" : "Add Student"}</h3>

    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="overall_marks" type="number" placeholder="Marks" value={form.overall_marks} onChange={handleChange} />
      <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />

      <div className="form-actions">
        <button type="submit" className="add-btn">Save</button>
        <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
      </div>
    </form>
  </div>
</div>
  );
}

export default StudentForm;
