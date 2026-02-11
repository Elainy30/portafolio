import projects01 from '../assets/images/projects01.png';
import projects02 from '../assets/images/projects02.png';
import projects04 from '../assets/images/projects04.png';
import education01 from '../assets/logos/digitalMujer.png';
import education02 from '../assets/logos/unicaribe-logo.png';
import education03 from '../assets/logos/aluraoracle.png';
import education04 from '../assets/logos/udemy.png';

export const navLinks = [
  { href: '#profile', label: 'INICIO' },
  { href: '#projects', label: 'PROYECTOS' },
  { href: '#skills', label: 'HABILIDADES' },
  { href: '#education', label: 'FORMACIÓN' },
  { href: '#contact', label: 'CONTACTO' },
];

export const profileSocialLinks = [
  { href: 'https://www.instagram.com/elainyv_/', label: 'Instagram' },
  { href: 'https://web.facebook.com/elainy.vilorio', label: 'Facebook' },
  { href: 'https://github.com/Elainy30', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/elainy-vilorio', label: 'LinkedIn' },
];

export const projects = [
  {
    image: projects01,
    title: 'Encriptador de Texto',
    description: 'Aplicación web que permite encriptar y desencriptar texto de manera simple y rápida.',
    demoLink: 'https://elainy30.github.io/EncriptadorDeTexto/',
    repoLink: 'https://github.com/Elainy30/EncriptadorDeText',
  },
  {
    image: projects02,
    title: 'Juego del Número Secreto',
    description: 'Este proyecto es un sencillo juego del número secreto implementado en JavaScript.',
    demoLink: 'https://elainy30.github.io/2035-logica-programacion-2-Aula1/',
    repoLink: 'https://github.com/Elainy30/2035-logica-programacion-2-Aula1',
  },
  {
    image: projects04,
    title: 'Buscador de Gif',
    description: 'Aplicación web desarrollada en React que permite buscar y visualizar GIFs animados utilizando la API de Giphy.',
    demoLink: 'https://gif-expect.netlify.app',
    repoLink: 'https://github.com/Elainy30/gif-expect-react',
  },
];

export const educationData = [
  {
    image: education01,
    title: 'Desarrollo web + Cloud Computing',
    description: 'Desarrollo de habilidades tecnológicas y liderazgo en el ámbito digital, con enfoque en empoderamiento y transformación profesional.',
    date: 'Enero 2024 - Agosto 2024',
  },
  {
    image: education02,
    title: 'Ingeniería de Software',
    description: 'Diseño, desarrollo y optimización de sistemas complejos, con un enfoque en buenas prácticas, arquitectura y gestión de proyectos.',
    date: 'Septiembre 2022 - Pausado',
  },
  {
    image: education03,
    title: 'Desarrollo Backend',
    description: 'Diseño y desarrollo de aplicaciones con Java, Spring Framework, y la integración de IA, enfocados en productividad y escalabilidad.',
    date: 'Agosto 2024 - Diciembre 2024',
  },
  {
    image: education04,
    title: 'React de Cero a Experto',
    description: 'Curso intensivo en desarrollo web full stack utilizando MERN stack (MongoDB, Express, React, Node.js).',
    date: 'Julio 2024 - Actual',
  },
];
