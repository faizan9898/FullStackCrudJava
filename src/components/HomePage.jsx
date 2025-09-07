import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../css/HomePage.css";

const HomePage = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get("http://localhost:8888/students/all")
            .then((response) => {
                setStudents(response.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching students:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="container">
            {/* Header Section */}
            <header className="header">
                <img src="st.png" alt="Logo" className="logo" />
                <h1>Student Registration Portal</h1>
            </header>

            {/* Navigation Bar */}
            <nav className="navbar">
                <Link to="/insert">Insert Student</Link>

                <Link to="/contact">Contact Us</Link>
            </nav>

            {/* Student Table */}
            <div className="table-container">
                <h2>Registered Students</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student, index) => (
                                <tr key={student.id} className={index % 2 === 0 ? "even" : "odd"}>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>
                                        <Link to={`/update/${student.id}`} className="btn edit-btn">Edit</Link>
                                        <Link to={`/delete/${student.id}`} className="btn delete-btn">Delete</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Footer */}
            <footer className="footer">
                <p>© 2025 Student Portal. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default HomePage;
