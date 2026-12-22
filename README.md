# Antes de la tormenta

Web de apoyo para jugar a rol en el mundo del Archivo de las Tormentas: creador de personajes, ficha para jugar, test, dados, compendio de talentos, guía de Roshar y mesa del DJ.

Son archivos estáticos. No hay que instalar ni compilar nada, y no usa servidor, cuentas ni cookies.

## Publicarla

### 1. GitHub

1. Crea un repositorio nuevo en github.com.
2. Pulsa **Add file > Upload files** y arrastra **el contenido** de esta carpeta (no la carpeta entera). `index.html` tiene que quedar en la raíz.
3. Pulsa **Commit changes**.

### 2. Cloudflare Pages

1. En el panel de Cloudflare, entra en **Workers & Pages** y crea una aplicación de **Pages** conectada a Git.
2. Elige el repositorio.
3. Framework preset: **None**. Build command: vacío. Build output directory: `/`.
4. Despliega. Cada cambio que subas a GitHub se publicará solo.

También funciona con GitHub Pages: **Settings > Pages > Deploy from a branch > main / (root)**.

## Probarla en tu ordenador

Abre `index.html` con doble clic, o ejecuta `python3 -m http.server` en la carpeta y entra en `http://localhost:8000`.

## Dónde se guardan las cosas

En el navegador de cada persona (`localStorage`). Nada sale de su equipo. Para pasar un personaje a otra persona o a otro dispositivo, usa **Copiar enlace** o **Descargar archivo**.

## Qué tocar para cambiar algo

| Archivo | Qué contiene |
|---|---|
| `js/talentos.js` | Caminos, cantores, órdenes, potencias y todos los talentos |
| `js/datos.js` | Habilidades, culturas, equipo, estados y personajes rápidos |
| `js/glosario.js`, `js/aprender.js` | Explicaciones emergentes, glosario y tutorial |
| `js/test.js` | Preguntas del test y textos de Roshar |
| `js/nucleo.js` | Reglas y cálculos |
| `js/creador.js`, `js/ficha.js`, `js/vistas.js` | Pantallas |
| `css/estilos.css` | Colores y diseño |
| `img/` | Ilustraciones y esferas |

## Aviso

Proyecto de fans, gratuito y no oficial. No está afiliado a Dragonsteel Entertainment, Brotherwise Games ni Devir. No incluye textos ni ilustraciones de los libros: los resúmenes son propios y remiten a la página del manual, que hace falta para jugar. No subas los PDF al repositorio.

Tipografías: Alegreya y Alegreya Sans, con licencia SIL OFL.
