# Museo Virtual de Filosofía · Versión 2

Prototipo web 2D hecho con HTML, CSS y JavaScript puro. No necesita instalar librerías. Abre `index.html` con VS Code y usa Live Server.

## Controles
- WASD o flechas: moverse.
- E: interactuar con exhibiciones, pedestales y puertas.
- El diario/mochila se abre desde el botón superior derecho.

## MUY IMPORTANTE: cómo modificar el museo
La configuración está centralizada principalmente en `js/config.js`. Es el archivo que debes editar primero. Los sistemas de dibujo, movimiento y progreso están separados para que no tengas que cambiar su código cuando solo quieras editar contenido.

### Cambiar exhibiciones
Dentro de `EXHIBITS` cada objeto representa una exhibición. Duplica un objeto completo y cambia:
- `id`: identificador único.
- `room`: sala donde aparece (`socrates`, `identity` o `knowledge`).
- `x`, `y`: posición en el mapa.
- `title`, `symbol`, `color`: identidad visual.
- `description`, `question`, `extra`: contenido.
- `quiz`: pregunta, opciones, índice de respuesta correcta (empieza en 0) y explicación.
- `hitbox.width` y `hitbox.height`: área de detección independiente del tamaño visual.

Para agregar una exhibición nueva a una sala existente, basta con añadirla a `EXHIBITS`. Para agregar preguntas adicionales de sala, edita `ROOM_QUIZZES`.

### Cambiar salas
En `ROOMS` puedes modificar:
- `name`, `width`, `height`: nombre y dimensiones.
- `spawn`: punto donde aparece el jugador.
- `introTitle`, `intro`, `introSymbol`: introducción que se reproduce una sola vez.
- `doors`: puertas, posición, ancho, sala destino y posición de llegada.
- `pedestal`: posición, dimensiones, título, descripción e información adicional.
- `decorations`: columnas, plantas y lámparas.

Si agregas una sala nueva, también debes conectarla mediante una puerta, agregar sus preguntas en `ROOM_QUIZZES` y su sello en `REWARDS`. La progresión está configurada de forma secuencial según el orden de `ROOMS`.

### Colores, movimiento y ajustes
En `SETTINGS` cambia velocidad, radio de colisión, distancia de interacción, tamaño de baldosa y colores principales. `debugHitboxes:true` muestra las áreas de prueba para ajustar la detección.

### Tamaños de sprites e hitboxes
Los gráficos de exhibición actuales son placeholders dibujados en Canvas. Sus hitboxes están definidas en `EXHIBITS[].hitbox`. El dibujo de la exhibición está en `js/world.js` (función `exhibit`); puedes cambiar su tamaño visual sin cambiar la hitbox. Las colisiones de columnas y pedestales están en `js/world.js`, función `collides`.

### Imágenes y videos
La versión actual utiliza símbolos y formas de Canvas como recursos provisionales, por lo que funciona aunque aún no tengas los assets finales. Las carpetas `assets/images/` y `assets/videos/` están preparadas para incorporar después sprites del jugador, exhibiciones, paredes, suelos, decoración, interfaz y videos de introducción. La carga automática de imágenes y reproducción de videos reales quedan como siguiente ampliación; no se finge que ya están implementadas.

## Sistemas incluidos
- Vestíbulo y tres salas: Sócrates/diálogo; barco de Teseo/Odiseo; razón/conocimiento.
- Cámara cenital, paredes con volumen, puertas, suelo de baldosas y profundidad Y.
- Personaje con movimiento y colisiones.
- Exhibiciones flotantes y panel de información a la derecha.
- Pedestales con información adicional y cuestionario de sala.
- Cuestionario por exhibición y cuestionario de sala, ambos de selección múltiple.
- Introducciones por sala, reproducidas una sola vez y con opción de saltar.
- Diario/mochila con diario, coleccionables y catálogo de exhibiciones.
- Progreso y guardado local con `localStorage`.
- Recompensa perfecta si se examinan todas las exhibiciones y se responden correctamente todos los cuestionarios al primer intento.

## Archivos
- `config.js`: configuración editable.
- `world.js`: dibujo del mundo, paredes, profundidad, puertas y colisiones.
- `player.js`: personaje y movimiento.
- `interactions.js`: interacciones, cuestionarios, desbloqueo y recompensas.
- `storage.js`: persistencia local.
- `ui.js`: paneles y HUD.
- `main.js`: bucle principal.

## Alcance
No incluye todavía cuentas de usuario, base de datos en línea, estadísticas públicas, editor visual de mapas, sprites finales ni videos reales. Está preparado para ampliarse sin mezclar esos futuros sistemas con los datos del museo.
