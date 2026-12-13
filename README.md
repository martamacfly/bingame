# Bingo

Juego de bingo para jugar con los tuyos. Al abrirlo eliges el juego: **callejero**, **cena de Navidad**, **viaje en coche**, **aeropuerto**, **playa** u **oficina**. Cada uno tiene su estilo y sus casillas. Es una web estática (HTML + CSS + JS, sin dependencias) y además una **PWA**: se puede instalar en el móvil como si fuera una app y funciona sin conexión.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La página |
| `styles.css` | Los estilos |
| `app.js` | La lógica del juego |
| `modes.js` | Los juegos: textos, categorías y casillas |
| `manifest.webmanifest` | Nombre, colores e iconos de la app instalable |
| `sw.js` | Service worker: guarda la app para usarla sin internet |
| `icons/` | Iconos de la app |
| `og/` | Imágenes de vista previa al compartir el enlace (1200×630), una general y una por juego |
| `calle/`, `navidad/`, `coche/`, `aeropuerto/`, `playa/`, `oficina/` | Una página por juego solo con la vista previa (título, texto e imagen) para WhatsApp y redes; redirige al juego. El botón de compartir enlaza aquí. Si añades un juego, crea también su carpeta y su imagen |

## Juegos

- Las casillas y los textos de cada juego están en `modes.js`. Para añadir uno nuevo, copia un bloque, cámbiale la clave y dale estilo en `styles.css` con `[data-mode=clave]`.
- Las casillas que solo valen en una época o a una hora (castañas, luna de día…) se etiquetan al final de `modes.js` (`when`). No salen en partidas creadas en otro momento. El mes y si es de día o de noche van escondidos en el código de la partida, así que quien se une más tarde tiene el mismo cartón.
- «Cambiar casilla» deja cambiar una de cada cinco casillas del cartón: 2 en el 3×3, 3 en el 4×4 y 5 en el 5×5, para lo que no se puede prever, como la lluvia. Cada cambio se registra en las estadísticas (`casilla_cambiada`): así se ve qué casillas cuestan más.
- Al compartir, el enlace lleva el juego y la partida. Sin nombre, todos tienen el mismo cartón (carrera); si cada uno pone su nombre, cada uno tiene un cartón distinto.
- La antigua dirección `/navidad/` redirige al juego de Navidad.

## Probar en tu ordenador

```powershell
python -m http.server 5173
```

Y abre http://localhost:5173

## Publicarlo en internet (gratis)

Cualquiera de estas sirve; sube la carpeta tal cual:

- **Netlify Drop** (lo más fácil): entra en https://app.netlify.com/drop y arrastra la carpeta `bingame`. Te da una URL al momento.
- **GitHub Pages**: crea un repositorio, sube los archivos y activa *Settings → Pages → Deploy from branch (main)*.
- **Vercel / Cloudflare Pages**: importa el repositorio o arrastra la carpeta; no necesita configuración de build.

Tiene que servirse por **HTTPS** (todas las anteriores lo hacen) para que se pueda instalar como app.

## Instalarla en el móvil

- **Android (Chrome)**: abre la URL → menú ⋮ → *Instalar aplicación*.
- **iPhone (Safari)**: abre la URL → botón Compartir → *Añadir a pantalla de inicio*.

## Al hacer cambios

Sube el número de versión en `sw.js` (`bingo-v6` → `bingo-v7`) y el `?v=` de `index.html` para que los móviles que ya la tienen instalada descarguen la nueva versión.

## ¿Y en Google Play / App Store?

- **Google Play**: se puede empaquetar esta misma PWA con https://www.pwabuilder.com (genera el paquete para Play Store a partir de la URL publicada).
- **App Store**: requiere envolverla con Capacitor y compilar en un Mac con Xcode, más la cuenta de desarrollador de Apple (99 €/año).
