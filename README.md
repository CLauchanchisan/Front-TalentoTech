# 🌸 La vieja Floreria — Sitio Web y Consumo de APIs

Sitio web desarrollado para **La vieja Floreria**, combinando estructura HTML5 semántica, estilos responsivos con Flexbox y CSS Grid, y JavaScript moderno con consumo asincrónico de APIs públicas y renderizado dinámico en el DOM.

## 🧭 Secciones del Sitio
- **Inicio (`#inicio`)**: Portada de bienvenida (`hero`) con imagen de fondo y encabezado principal.
- **Clima y Fechas (`#clima`)**: Estado del clima actual en Buenos Aires con recomendación operativa para envíos y cuidado floral, junto con las próximas fechas especiales y feriados de Argentina.
- **Productos (`#productos`)**: Catálogo visual con arreglos florales (*Ramo Primavera*, *Rosas Clásicas* y *Flores Silvestres*).
- **Dedicatorias (`#dedicatorias`)**: Frases e inspiración traducidas al español para acompañar regalos o tarjetas, con botón para cargar nuevas frases.
- **Reseñas (`#resenas`)**: Opiniones de clientes estructuradas con `blockquote` y `cite`.
- **Multimedia**: Video embebido relacionado con el mercado de flores de Buenos Aires.
- **Contacto (`#contacto`)**: Formulario con campos de nombre, correo electrónico y mensaje.

## 🚀 Tecnologías y Características
- **HTML5 Semántico y Accesibilidad**: Uso de `header`, `nav`, `main`, `section`, `article`, `blockquote`, `cite` y `footer`, además de `aria-label`, `aria-live="polite"`, etiquetas `<label>` asociadas a sus controles y `loading="lazy"` en las imágenes de productos.
- **CSS3 Externo y Diseño Responsive**:
  - Variables en `:root` y tipografía **Poppins** desde Google Fonts.
  - **Flexbox** en encabezado, navegación, tarjetas de productos, formulario y acciones.
  - **CSS Grid** (`repeat(auto-fit, minmax(220px–250px, 1fr))`) en las grillas de dedicatorias, fechas especiales y reseñas.
  - **Media Queries** (`max-width: 768px`) para adaptar navegación, cabecera y formulario a pantallas pequeñas.
- **JavaScript (ES6+), APIs y DOM**:
  - **Open-Meteo**: Consulta del clima actual (`temperature_2m` y `weather_code`) en Buenos Aires (`-34.61, -58.38`), clasificación en estados visuales (`clima-calido`, `clima-lluvia`, `clima-error`) y botón de actualización manual.
  - **DummyJSON (`/quotes`) + MyMemory**: Obtención de citas breves con paginación/desplazamiento variable (`limit` y `skip`) y traducción dinámica de inglés a español (`en|es`), con botón para solicitar nuevas frases.
  - **ArgentinaDatos**: Consulta de feriados y fechas especiales del calendario oficial para destacar próximas jornadas desde la fecha actual.
  - **Manipulación segura del DOM y manejo de errores**: Renderizado con `document.createElement`, `DocumentFragment`, `textContent` y `replaceChildren`, evitando inyección de HTML crudo, y control de peticiones con `async/await`, `try/catch`, validación de `response.ok` y estados de carga/error.
- **Formulario de Contacto**: Configurado con **Formspree** (`action` pendiente de completar con el ID del formulario propio).

## 📁 Estructura del Proyecto
- `index.html`: Estructura semántica y contenedores del DOM.
- `styles.css`: Estilos generales, variables, layouts con Flexbox/Grid y media queries.
- `app.js`: Consumo de APIs, traducción, formateo de datos, manejo de estados y actualización del DOM.
- `README.md`: Documentación general del proyecto.

## 🔗 Enlaces del Proyecto
- **Sitio Web Publicado (GitHub Pages)**: [https://clauchanchisan.github.io/Front-TalentoTech/](https://clauchanchisan.github.io/Front-TalentoTech/)
- **Repositorio (Código fuente)**: [https://github.com/CLauchanchisan/Front-TalentoTech](https://github.com/CLauchanchisan/Front-TalentoTech)