import React from "react";
import p1 from "../assets/birthday.png";
import p2 from "../assets/questions.png";
import p3 from "../assets/reviews.png";
import p4 from "../assets/tours.png";

import { projects } from "../data";
const Projects = () => {
  return (
    <section className="projects">
      <div className="title">
        <h2>projects</h2>
        <div className="title-underline"></div>
      </div>
      <div className="projects-center">
        {projects.map((project) => (
          <a
            href={project.url}
            key={project.id}
            target="_blank"
            rel="noreferrer"
            className="project"
          >
            <img src={project.image} alt={`${project.title}`} className="img" />
            <h5>{}</h5>
          </a>
        ))}
      </div>
    </section>
  );
};
export default Projects;
