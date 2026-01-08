import React from 'react';
import StudentList from './components/StudentList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';


function App() {
  return (
    <div className="container">
      <h2>Student Management System</h2>
      <StudentList />
      <ToastContainer />
    </div>
  );
}

export default App;
