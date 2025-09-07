import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../css/UpdateStudent.css"; // Import CSS for styling

const UpdateStudent = () => {
    const { id } = useParams(); // Get the student ID from the URL
    const navigate = useNavigate(); // For navigating after update

    const [studentData, setStudentData] = useState({
        name: "",
        email: ""
    });

    // Fetch the student data by ID when the component mounts
    useEffect(() => {
        axios
            .get(`http://localhost:8888/students/${id}`) // API endpoint to get the student data
            .then((response) => {
                console.log("Student data fetched:", response.data); // Log the response data
                setStudentData(response.data); // Set the data to state
            })
            .catch((error) => {
                console.error("Error fetching student:", error);
                // alert("Failed to load student details.");
            });
    }, [id]);

    const handleUpdate = (e) => {
        e.preventDefault();
        console.log("Sending data: ", studentData); // Log data for debugging

        // Send the updated data to the backend
        axios
            .put(`http://localhost:8888/students/update/${id}`, studentData) // API endpoint to update student
            .then((response) => {
                alert("Student updated successfully!");
                navigate("/"); // Navigate to the home page after success
            })
            .catch((error) => {
                console.error("Error updating student:", error);
                alert("Failed to update student.");
            });
    };

    return (
        <div className="update-container">
            <h2 className="update-heading">Update Student</h2>
            <form onSubmit={handleUpdate} className="update-form">
                <label className="update-label">ID</label>
                <input
                    type="text"
                    value={id} // This is read-only, it will show the student ID
                    readOnly
                    className="update-input"
                />
                <label className="update-label">Name</label>
                <input
                    type="text"
                    value={studentData.name}
                    onChange={(e) => setStudentData({ ...studentData, name: e.target.value })}
                    required
                    className="update-input"
                />
                <label className="update-label">Email</label>
                <input
                    type="email"
                    value={studentData.email}
                    onChange={(e) => setStudentData({ ...studentData, email: e.target.value })}
                    required
                    className="update-input"
                />
                <button type="submit" className="update-button">Update</button>
            </form>
        </div>
    );
};

export default UpdateStudent;
