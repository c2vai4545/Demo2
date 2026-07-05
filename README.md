# Mecánica Rivera — Landing Page

Página web one page para un taller mecánico ficticio. Desarrollada con HTML semántico, CSS vanilla y JavaScript vanilla.

## Estructura del proyecto

```
/
├── index.html              # Página principal (one page, 5 secciones)
├── AGENTS.md               # Guía de trabajo para el proyecto
├── assets/
│   ├── img/                # Imágenes del carrusel de trabajos
│   ├── styles/
│   │   └── style.css       # Estilos con variables CSS en :root
│   └── js/
│       └── script.js       # Lógica JS con datos centralizados
└── README.md
```

## Secciones

1. **Inicio** — Hero slider automático con 3 slides, flechas y dots
2. **Quiénes somos** — Timeline vertical con 3 hitos (2008, 2015, Actualidad)
3. **Servicios** — Grid de 4 tarjetas + banner de descuento para flotas
4. **Trabajos** — Carrusel Cover Flow 3D con 6 cards e imágenes reales, autoplay y pausa al hover
5. **Contacto** — Formulario con validación, Google Maps, badges de confianza

## Dependencias externas

- Font Awesome 6 (CDN)
- Google Fonts — Montserrat (CDN)
- Google Maps — iframe embebido

## Cómo usar

Abrir `index.html` en cualquier navegador. No requiere servidor ni build.

## Personalización

- **Colores**: editar variables `:root` en `assets/styles/style.css`
- **Datos de la empresa**: editar objeto `companyData` en `assets/js/script.js`
