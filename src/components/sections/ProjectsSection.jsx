import ProjectCard from '../features/ProjectCard';
import { projects } from '../../data/portfolioData';

const ProjectsSection = () => {
  return (
    <section id="projects" className="projects-section">
      <h2>PROYECTOS</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
      <a
        href="https://github.com/Elainy30?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-pj"
      >
        VER MAS PROYECTOS
      </a>
    </section>
  );
};

export default ProjectsSection;
