# LuiLab · luilab.cl

Sitio estático, sin instalación ni compilación.

- `index.html`: estructura. `estilo.css`: diseño. `app.js`: menú, fichas y animaciones.
- `luilab-firma.js`: firma animada de LuiLab, ajustada solo para la web (más grande, 2 s).
- `img/`: logo e íconos de las apps. `fuentes/`: Roboto (licencia OFL).

## Contenido y mantenedor
- Todos los textos e imágenes están en `contenido.json` e `img/demo/`.
- Se editan desde `admin.html`, que guarda directo en `main`. Antes de cambiar el repositorio, hacer `git pull` y no sobrescribir `contenido.json`.
- `sims.js`: demostraciones pequeñas de cada proyecto.

- `juegos/`: sección Juegos. Cada juego es una página independiente (`solitario`, `escoba`, `calma`, `sudoku`, `2048`, `memoria`, `trivia`, `palabra`). Los de lógica y conocimiento comparten el estilo `juegos/juegos.css`. Su ficha en el menú sale de `juegos` en `contenido.json` (cada uno con su `cat`, que arma las secciones); esa lista se edita a mano (el mantenedor la conserva, pero no la muestra).
