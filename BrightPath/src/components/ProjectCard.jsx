const ProjectCard = ({project}) => {
    return (<div className="project-card" key={project.id}>
            <div className="project-image">
                <img src={project.screenshot} alt={project.name}/>
            </div>
            <div className="project-content">
                <span className="project-type">{project.type}</span>
                <h2>{project.name}</h2>
                <p className="project-client">Made for: {project.client}</p>
                <p>{project.description}</p>
                <div className="project-details"><h3>Development Overview</h3><p>{project.details}</p></div>
            </div>
        </div>)
}

export default ProjectCard;