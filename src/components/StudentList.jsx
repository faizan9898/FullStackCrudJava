import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/StudenList.css";
import { FaEnvelope } from "react-icons/fa";  // Import email icon

const ProfileCard = ({ student }) => {
    return (
        <div className="profile-card">
            {/* Use a default image or student's photo */}
            <img src={student.photo || "default.jpg"} alt="Student" />
            <h3>{student.name}</h3>
            <p>{student.email}</p>
        </div>
    );
};

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true); // Loading state
    const [darkMode, setDarkMode] = useState(false); // Dark mode state

    useEffect(() => {
        axios.get("http://localhost:8888/students/all")  // Correct URL
            .then(response => {
                console.log("Fetched Data:", response.data); // Log the fetched data
                setStudents(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, []);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    return (
        <div className={`student-list-container ${darkMode ? 'dark' : ''}`}>
            <button className="dark-mode-toggle" onClick={toggleDarkMode}>
                {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
            <h2 className="title">Student List</h2>

            {loading ? (
                <div className="loading-spinner">Loading...</div> // Simple loading spinner
            ) : (
                <>
                    {students.length > 0 ? (
                        <div className="student-cards">
                            {students.map(student => (
                                <ProfileCard key={student.id} student={student} />
                            ))}
                        </div>
                    ) : (
                        <p className="no-students">No students found</p>
                    )}
                </>
            )}
        </div>
    );
};

export default StudentList;
