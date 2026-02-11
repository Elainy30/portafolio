import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaNodeJs } from 'react-icons/fa';
import { SiBabel, SiTailwindcss, SiRedux, SiJest, SiHeroku, SiMongodb, SiExpress } from 'react-icons/si';

const skills = [
  { label: 'HTML5', icon: FaHtml5 },
  { label: 'CSS3', icon: FaCss3Alt },
  { label: 'JavaScript', icon: FaJs },
  { label: 'GitHub', icon: FaGithub },
  { label: 'Git', icon: FaGitAlt },
  { label: 'React', icon: FaReact },
  { label: 'Redux', icon: SiRedux },
  { label: 'Node.js', icon: FaNodeJs },
  { label: 'Babel', icon: SiBabel },
  { label: 'Tailwind CSS', icon: SiTailwindcss },
  { label: 'Jest', icon: SiJest },
  { label: 'Heroku', icon: SiHeroku },
  { label: 'MongoDB', icon: SiMongodb },
  { label: 'Express', icon: SiExpress },
];

const SkillsSection = () => {
  return (
    <div id="skills" className="skills-section">
      <h2>Habilidades</h2>
      <div className="skills-container">
        {skills.map(({ label, icon: Icon }) => (
          <div key={label} className="skill">
            <Icon />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;
