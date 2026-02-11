import PropTypes from 'prop-types';

const EducationCard = ({ image, title, description, date }) => {
  return (
    <div className="education-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="education-date">{date}</span>
    </div>
  );
};

EducationCard.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
};

export default EducationCard;
