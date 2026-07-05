# AGENTS.md — Guía de trabajo para el proyecto

## Stack tecnológico

- **HTML5 semántico** — estructura clara con etiquetas semánticas (`<nav>`, `<main>`, `<section>`, `<footer>`, etc.)
- **CSS vanilla** — con variables CSS en `:root` para colores, tipografía y espaciados. Sin preprocesadores.
- **JavaScript vanilla** — sin frameworks ni librerías. Toda la lógica en un solo archivo.
- **Bootstrap** — opcional, solo si se necesita acelerar maquetado de componentes complejos. Preferir CSS vanilla.

## Dependencias externas permitidas

- Font Awesome (CDN) — íconos
- Google Fonts — tipografía Montserrat (CDN)
- Google Maps — iframe embebido

## Reglas de trabajo

### 1. Cambios estructurales

Se considera **cambio estructural** cualquier modificación que implique:

- Creación o eliminación de archivos
- Cambios en rutas de archivos o directorios
- Adición o cambio de dependencias externas
- Cambios en la estructura del HTML (nuevas secciones, cambios en la navegación)
- Cambios en la arquitectura del CSS o JS

### 2. Actualización de README.md

Después de cada tarea:

1. Verificar si hubo **cambio estructural** (revisar la lista arriba).
2. Si **sí** hubo cambio estructural → **actualizar `README.md`** antes de dar la tarea por completa.
3. Si **no** hubo cambio estructural → la tarea se puede marcar como completa sin tocar `README.md`.
4. **No marcar la tarea como completa** si hubo cambio estructural y `README.md` no está actualizado.

### 3. Checklist post-tarea

```
[ ] ¿Hubo cambio estructural? (nuevo archivo, sección, ruta, dependencia)
[ ] Si sí → ¿Se actualizó README.md?
[ ] Si no → tarea completa sin tocar README
[ ] ¿La tarea está realmente completa? (verificar antes de marcar)
```

### 4. Convenios de código

- **HTML**: usar siempre etiquetas semánticas. Comentar bloques importantes con `<!-- === BLOQUE === -->`.
- **CSS**: todas las referencias a colores, fuentes y espaciados deben usar las variables definidas en `:root`. Comentar secciones.
- **JS**: usar `const`/`let`. Comentar funciones. Datos editables centralizados en un objeto (ej. `companyData`).

### 5. Formulario de contacto

El formulario debe manejarse con JavaScript (`preventDefault`) y mostrar un mensaje de confirmación sin recargar la página.
