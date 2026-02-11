import { FaInstagram, FaFacebookF, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import profilePic from '../../assets/images/profile-pic.png';
import { profileSocialLinks } from '../../data/portfolioData';

const socialIcons = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
};

const Profile = () => {
  return (
    <div id="profile" className="profile">
      <div className="social-links">
        {profileSocialLinks.map(({ href, label }) => {
          const Icon = socialIcons[label];

          return (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon />
            </a>
          );
        })}
      </div>
      <div className="profile-text">
        <h3>Hola! Soy</h3>
        <h1>Elainy Vilorio</h1>
        <h3>DESARROLLADORA WEB FRONT-END</h3>
        <p>
          Soy una desarrolladora web front-end con experiencia en HTML5, CSS3, JavaScript, y frameworks como React. Me apasiona crear
          interfaces modernas y funcionales, utilizando tecnologías como TypeScript, Tailwind CSS, y Redux. Además, domino
          herramientas como Git y GitHub para el control de versiones, y tengo conocimientos en Node.js y MongoDB. Mi enfoque es
          escribir código limpio y eficiente, siempre buscando mejorar y aprender nuevas tecnologías.
        </p>
        <a
          href="https://www.canva.com/design/DAFhVSHYQvM/iQj2B-Nzs1TDt0b7FP-1qA/edit?utm_content=DAFhVSHYQvM&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cv"
        >
          VER CV ACTUALIZADO
        </a>
      </div>
      <div className="profile-image">
        <img src={profilePic} alt="Elainy Vilorio" />
      </div>
    </div>
  );
};

export default Profile;
