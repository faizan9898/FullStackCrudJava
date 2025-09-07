import React from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../css/DeleteStudent.css";

const DeleteStudent = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const handleDelete = () => {
        axios
            .delete(`http://localhost:8888/students/delete/${id}`)
            .then((response) => {
                alert("Student deleted successfully!");
                navigate("/");
            })
            .catch((error) => {
                console.error("Error deleting student:", error);
                alert("Failed to delete student.");
            });
    };

    const handleCancel = () => {
        navigate("/");
    };

    return (
        <div className="delete-container">
            <div className="delete-box">
                <h2>Are you sure you want to delete this student?</h2>
                <div className="button-container">
                    <button className="delete-btn" onClick={handleDelete}>
                        Yes, Delete
                    </button>
                    <button className="cancel-btn" onClick={handleCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteStudent;
