import ProjectCard from "../components/ProjectCard.jsx"
import {ProjectList} from "../assets/Data/Projects.js"

const Projects = () => {
    return (<div className="projects-page">
            <div className="pageDesc">
                <h1>Our Projects</h1>
                <p>
                    Technology solutions built to support
                    organizations and communities.
                </p>
            </div>
            <div className="projects-grid">
                {ProjectList.map((project) => (<ProjectCard project={project}/>))}
            </div>
            <div className="project-contact">
                <div className="contact-content">
                    <span className="project-type">LET'S WORK TOGETHER</span>
                    <h2>Have a project in mind?</h2>
                    <p>We'd love to hear about your ideas!</p>
                    <a href="/BrightPathTech/#/contact" className="contact-button">Get in touch →</a>
                </div>
            </div>
        </div>);
};

export default Projects;
