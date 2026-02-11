import PropTypes from 'prop-types';

const ProjectCard = ({ image, title, description, demoLink, repoLink }) => {
  return (
    <div className="project-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="buttons">
        <a href={demoLink} target="_blank" rel="noopener noreferrer">
          <button className="demo-button">DEMO</button>
        </a>
        <a href={repoLink} target="_blank" rel="noopener noreferrer">
          <button className="repo-button">REPO</button>
        </a>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  demoLink: PropTypes.string.isRequired,
  repoLink: PropTypes.string.isRequired,
};

export default ProjectCard;
