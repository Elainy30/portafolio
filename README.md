# Portafolio personal (React + Vite)

Aplicación web para presentar perfil profesional, proyectos, formación, habilidades y un formulario de contacto.

## Scripts disponibles

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: genera la versión de producción.
- `npm run preview`: previsualiza el build generado.
- `npm run lint`: valida calidad de código con ESLint.
- `npm run deploy`: publica `dist` en GitHub Pages.

## Mejoras aplicadas (código limpio)

### 1) Centralización de datos
Se movió el contenido estático (navegación, proyectos, formación y enlaces sociales) a `src/data/portfolioData.js` para separar datos de la lógica visual y simplificar mantenimiento.

### 2) Componentes más declarativos
- `Header`, `ProjectsSection`, `EduSection`, `Profile` y `SkillsSection` ahora renderizan listas usando `map` sobre estructuras de datos.
- Se eliminaron repeticiones de JSX para hacer más legible y escalable cada sección.

### 3) Mejoras de calidad y consistencia
- Se eliminaron imports de `React` no utilizados para cumplir con ESLint en React moderno.
- Se añadieron `PropTypes` en componentes reutilizables (`ProjectCard` y `EducationCard`).
- Se mejoró el manejo de estado del formulario (`ContactForm`) con actualización funcional y estado inicial centralizado.
- Se agregaron `aria-label` a enlaces de iconos sociales para mejorar accesibilidad básica.

### 4) Limpieza general del código
- Se normalizó formato y espaciado de componentes.
- Se extrajo la configuración del slider en `EduSection` a una constante dedicada (`sliderSettings`).
- Se mejoró el uso de `key` en listas usando valores estables (`title` o `href`) en lugar de índices.

## Estructura relevante

```text
src/
  components/
    features/
    layout/
    sections/
  data/
    portfolioData.js
```

## Validación recomendada

```bash
npm install
npm run lint
npm run build
```
