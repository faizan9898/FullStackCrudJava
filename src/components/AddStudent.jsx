import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/AddStudent.css";

const AddStudent = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleAdd = (e) => {
        e.preventDefault();
        axios
            .post("http://localhost:8888/students/add", { name, email })
            .then(() => {
                alert("Student added successfully!");
                navigate("/");
            })
            .catch((error) => {
                console.error("Error adding student:", error);
                alert("Failed to add student.");
            });
    };

    return (
        <div className="add-student-container">
            <div className="form-box">
                <h2>Add Student</h2>
                <form onSubmit={handleAdd}>
                    <div className="input-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter student name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter student email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="submit-btn">Add Student</button>
                </form>
            </div>
        </div>
    );
};

export default AddStudent;
