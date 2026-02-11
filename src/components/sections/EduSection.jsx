import Slider from 'react-slick';
import EducationCard from '../features/EducationCard';
import { educationData } from '../../data/portfolioData';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  autoplay: true,
  autoplaySpeed: 5000,
};

const EduSection = () => {
  return (
    <section id="education" className="edu-section">
      <h2>Formación</h2>
      <Slider {...sliderSettings}>
        {educationData.map((education) => (
          <EducationCard key={education.title} {...education} />
        ))}
      </Slider>
    </section>
  );
};

export default EduSection;
