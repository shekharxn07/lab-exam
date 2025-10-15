import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [student, setStudent] = useState({ name: '', email: '', course: '' });
  const [message, setMessage] = useState('');
  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(process.env.REACT_APP_API_URL + '/api/students', student);
      setMessage(res.data.message || 'Student added');
      setStudent({ name: '', email: '', course: '' });
      fetchStudents();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || 'Error adding student');
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get(process.env.REACT_APP_API_URL + '/api/students');
      setStudents(res.data || []);
    } catch (err) {
      console.error('Fetch students error', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="container">
      <h1>Add Student Record</h1>
      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Name" value={student.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={student.email} onChange={handleChange} required />
        <input name="course" placeholder="Course" value={student.course} onChange={handleChange} required />
        <button type="submit">Add Student</button>
      </form>

      {message && <p className="message">{message}</p>}

      <h2>Saved Students</h2>
      <ul>
        {students.map(s => (
          <li key={s._id}>
            <strong>{s.name}</strong> — {s.email} — {s.course}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
