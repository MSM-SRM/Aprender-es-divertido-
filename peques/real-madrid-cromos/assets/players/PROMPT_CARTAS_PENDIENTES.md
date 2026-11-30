# Cartas Diamante pendientes de generar

> Estado: la generación automática de imágenes no está disponible (16–17/11/2026: sin credenciales válidas y cuota gratuita de Google agotada hasta mañana).
> La carta de Cristiano Ronaldo (`CR7_DIAMANTE_MADRID_vista_previa.png`) es la referencia de estilo aprobada.
> Estas 9 cartas se pueden generar con la misma herramienta que se usó para la de CR7, o mañana con la integración, cuando vuelva la cuota.
>
> **Actualización 30/11/2026:** Di Stéfano, Raúl y Modrić ya tienen cartas de dos caras aportadas por el usuario (`assets/players/<id>/anverso.jpg` + `reverso.jpg`). Quedan 6: Benzema, Puskás, Zidane, Gento, Ramos y Casillas.

## Cómo generar cada carta

1. Usa como imagen de referencia `peques/real-madrid-cromos/CR7_DIAMANTE_MADRID_vista_previa.png`.
2. Guarda cada resultado en la ruta exacta indicada (nombre incluido).
3. Vertical 2:3, retrato serio y con orgullo, de medio perfil (tres cuartos), mirada ligeramente hacia arriba, camiseta blanca del Real Madrid de su época, marco de mosaico prismático blanco/plata/azul hielo, interior azul marino con escudo del Real Madrid como marca de agua, bandera de su nacionalidad ondeando con flecos dorados en la esquina superior derecha y placa inferior con nombre, dorsal, PARTIDOS/GOLES/TÍTULOS y «REAL MADRID · años».
4. Cuando estén las 9, avisa en la sesión: se integran en `data/players.json`, se actualiza el QA y se verifica el juego completo.

| # | Jugador | Ruta exacta |
|---|---|---|
| 02 | Alfredo Di Stéfano | `assets/players/alfredo-di-stefano/card-madrid.png` |
| 03 | Raúl González Blanco | `assets/players/raul-gonzalez/card-madrid.png` |
| 04 | Luka Modrić | `assets/players/luka-modric/card-madrid.png` |
| 05 | Karim Benzema | `assets/players/karim-benzema/card-madrid.png` |
| 06 | Ferenc Puskás | `assets/players/ferenc-puskas/card-madrid.png` |
| 07 | Zinedine Zidane | `assets/players/zinedine-zidane/card-madrid.png` |
| 08 | Paco Gento | `assets/players/paco-gento/card-madrid.png` |
| 09 | Sergio Ramos | `assets/players/sergio-ramos/card-madrid.png` |
| 10 | Iker Casillas | `assets/players/iker-casillas/card-madrid.png` |

## Prompts listos para copiar

En todos los casos empieza con: «Replicate exactly the layout, frame and style of the reference trading card (vertical 2:3 football collectible card). Ornate outer frame of small faceted prismatic holographic crystal tiles (white, silver, icy blue and pale gold reflections, low color saturation, jeweled border). Interior: very dark navy blue background with a subtle large Real Madrid crest watermark behind the player.» y termina con: «Same typography, proportions, composition and premium sharp finish as the reference card.»

**02 · Di Stéfano** — «Replace the player with Alfredo Di Stéfano as a 1950s-60s footballer: athletic man in his mid-30s, blond receding combed-back hair, strong jaw, serious proud dignified expression looking slightly upward, three-quarter body view, wearing the classic plain white Real Madrid crew-neck jersey of the 1950s. In the top-right corner a waving flag of Argentina (light blue-white-light blue stripes with golden sun) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "ALFREDO DI STÉFANO" on the left and the number "09" on the right; below it a row of three large white numbers with small grey uppercase labels: "396" PARTIDOS, "308" GOLES, "17" TÍTULOS; below, small uppercase text "REAL MADRID · 1953-1964".»

**03 · Raúl** — «Replace the player with Raúl González Blanco as a late-1990s/2000s footballer: young athletic Spanish man around 25, short dark brown hair, clean-shaven, serious proud intense expression looking slightly upward, three-quarter body view, wearing the white Real Madrid home jersey of that era with navy accents and crest. In the top-right corner a waving flag of Spain (red-yellow-red horizontal stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "RAÚL GONZÁLEZ" on the left and the number "07" on the right; below it a row of three large white numbers with small grey uppercase labels: "741" PARTIDOS, "323" GOLES, "15" TÍTULOS; below, small uppercase text "REAL MADRID · 1994-2010".»

**04 · Modrić** — «Replace the player with Luka Modrić as a 2020s footballer: fit Croatian man around 37, medium-length wavy light-brown hair, light stubble, calm serious proud expression looking slightly upward, three-quarter body view, wearing the modern white Real Madrid home jersey with navy details and crest. In the top-right corner a waving flag of Croatia (red-white-blue horizontal stripes with small red-white checkerboard shield) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "LUKA MODRIĆ" on the left and the number "10" on the right; below it a row of three large white numbers with small grey uppercase labels: "597" PARTIDOS, "43" GOLES, "28" TÍTULOS; below, small uppercase text "REAL MADRID · 2012-2025".»

**05 · Benzema** — «Replace the player with Karim Benzema as a 2020s footballer: athletic French man around 33, short black hair, neatly trimmed short beard, serious proud confident expression looking slightly upward, three-quarter body view, wearing the white Real Madrid home jersey with crest. In the top-right corner a waving flag of France (blue-white-red vertical stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "KARIM BENZEMA" on the left and the number "09" on the right; below it a row of three large white numbers with small grey uppercase labels: "648" PARTIDOS, "354" GOLES, "25" TÍTULOS; below, small uppercase text "REAL MADRID · 2009-2023".»

**06 · Puskás** — «Replace the player with Ferenc Puskás as a 1960s footballer: stocky strong Hungarian man around 35, dark combed-back hair, round face, serious proud dignified expression looking slightly upward, three-quarter body view, wearing the classic plain white Real Madrid crew-neck jersey of the 1960s. In the top-right corner a waving flag of Hungary (red-white-green horizontal stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "FERENC PUSKÁS" on the left and the number "10" on the right; below it a row of three large white numbers with small grey uppercase labels: "262" PARTIDOS, "242" GOLES, "10" TÍTULOS; below, small uppercase text "REAL MADRID · 1958-1966".»

**07 · Zidane** — «Replace the player with Zinedine Zidane as an early-2000s footballer: tall athletic French man around 30, receding dark hair, serious proud focused expression looking slightly upward, three-quarter body view, wearing the white Real Madrid home jersey of 2001-2006 with navy trim and crest. In the top-right corner a waving flag of France (blue-white-red vertical stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "ZINEDINE ZIDANE" on the left and the number "05" on the right; below it a row of three large white numbers with small grey uppercase labels: "227" PARTIDOS, "49" GOLES, "06" TÍTULOS; below, small uppercase text "REAL MADRID · 2001-2006".»

**08 · Gento** — «Replace the player with Francisco Gento as a 1960s footballer: lean athletic Spanish man around 30, dark wavy hair, angular face, serious proud determined expression looking slightly upward, three-quarter body view, wearing the classic plain white Real Madrid crew-neck jersey of the 1960s. In the top-right corner a waving flag of Spain (red-yellow-red horizontal stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "PACO GENTO" on the left and the number "11" on the right; below it a row of three large white numbers with small grey uppercase labels: "600" PARTIDOS, "182" GOLES, "23" TÍTULOS; below, small uppercase text "REAL MADRID · 1953-1971".»

**09 · Ramos** — «Replace the player with Sergio Ramos as a late-2010s footballer: strong athletic Spanish man around 32, short dark hair, full dark beard, intense serious proud expression looking slightly upward, three-quarter body view, wearing the white Real Madrid home jersey with crest. In the top-right corner a waving flag of Spain (red-yellow-red horizontal stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "SERGIO RAMOS" on the left and the number "04" on the right; below it a row of three large white numbers with small grey uppercase labels: "671" PARTIDOS, "101" GOLES, "22" TÍTULOS; below, small uppercase text "REAL MADRID · 2005-2021".»

**10 · Casillas** — «Replace the player with Iker Casillas as an early-2010s footballer: athletic Spanish man around 30, short dark brown hair, clean-shaven, serious proud focused expression looking slightly upward, three-quarter body view, wearing the white Real Madrid goalkeeper-style home jersey with crest. In the top-right corner a waving flag of Spain (red-yellow-red horizontal stripes) on flowing fabric with golden fringe. At the bottom, a dark navy rounded nameplate with a thin light border containing bold white uppercase text "IKER CASILLAS" on the left and the number "01" on the right; below it a row of three large white numbers with small grey uppercase labels: "725" PARTIDOS, "0" GOLES, "19" TÍTULOS; below, small uppercase text "REAL MADRID · 1999-2015".»

## Tras generar las 9

La integración pendiente (la hace la sesión al confirmar que los archivos existen):
1. `data/players.json`: `cardImage` y `number` para los 9 (`assetPending: false`).
2. `tests/validar-datos.html`: actualizar las reglas 8, 9 y 10 (dorsales por jugador e imágenes por jugador).
3. Verificar el juego en el navegador (10 cartas con imagen, dos caras, móvil 320/390) y actualizar `DECISIONES.md`, `TAREAS.md`, `README.md` y `ESTADO-PROYECTO.md`.

Nota: los dorsales usados (9, 7, 10, 9, 10, 5, 11, 4 y 1) son los históricos conocidos de cada jugador; quedan documentados en `DECISIONES.md`.
