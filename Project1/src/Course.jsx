import React from "react";
import './css/Course.css';
function Course({ course }) {
    const { id, title, description, instructor, link, image } = course;

    return (
        <div className="course-card">
            <img src={image} width={250} height={200} />
            <div className="course-info">
            <h4>{title}</h4>
            <h5>{description}</h5>
            <h3>{instructor}</h3></div>
            <div className="course-link"><a href={link} target="_blank" >  - Kursa Git</a></div>
        </div>
    )
}

export default Course;