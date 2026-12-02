# Mi Mundo de Aprendizaje

> Estado vivo, tareas y próximos pasos: [ESTADO-PROYECTO.md](../ESTADO-PROYECTO.md).
> Este archivo conserva el historial técnico y las decisiones anteriores.

## Objetivo
Crear una plataforma propia de juegos educativos para mis dos hijas,
partiendo de la estructura inicial de Mundo Mellis.

## Para quién
- Niña de 2 años y medio: juegos visuales, sonidos, colores, formas,
  animales, primeras palabras y números.
- Niña de 7 años: lectura, vocabulario, matemáticas, memoria, lógica,
  ciencias y retos progresivos.

## Objetivos principales
1. Tener juegos apropiados para cada edad.
2. Poder crear nuevos juegos fácilmente, sin programar cada uno.
3. Acceder desde cualquier dispositivo a través de Internet.
4. Poder utilizar los juegos sin conexión.
5. Guardar estrellas y progresos.
6. Mantener una interfaz sencilla, alegre y adaptada a cada edad.

## Estado actual
La web está en peques/index.html.
Es una aplicación de HTML, CSS y JavaScript en un solo archivo.

Funciones existentes:
- Selector de nivel de 3 y 7 años.
- Juegos de matemáticas, palabras, memoria y escucha.
- Síntesis de voz del navegador en español.
- Estrellas y retos guardados en localStorage.
- Diseño adaptable a móvil y ordenador.

## Plan de trabajo
1. Revisar y conservar una copia de seguridad de la versión inicial.
2. Mejorar la selección de perfiles y adaptar los juegos a cada edad.
3. Crear un editor sencillo para añadir juegos y preguntas.
4. Preparar una PWA con recursos descargables y funcionamiento offline.
5. Probar la web en ordenador, tableta y móvil.
6. Publicar mediante GitHub Pages.
7. Evaluar más adelante la sincronización online entre dispositivos.

## Consideraciones
- Los datos de localStorage se guardan en el navegador y dispositivo.
- Los juegos offline necesitarán sus recursos disponibles localmente.
- La sincronización entre dispositivos requerirá un servicio adicional.
- Antes de cambiar la aplicación, conservar una copia de seguridad.

## Próximo objetivo
Preparar una primera versión con dos mundos diferenciados,
uno para cada niña, manteniendo los juegos que ya funcionan.
# Hoja de ruta — Mi Mundo de Aprendizaje

## 1. Objetivo del proyecto

Crear una aplicación educativa y lúdica para Mireia y Sofía, adaptada a sus edades, que combine aprendizaje, creatividad, atención y diversión. El proyecto crecerá por etapas y mantendrá una versión funcional durante el desarrollo.

## 2. Perfiles

* **Mireia:** actividades educativas con distintos niveles, pruebas, puntuaciones e histórico de resultados.
* **Sofía:** actividades visuales, sonidos, colores, asociación, cuentos y juegos sencillos, con menos énfasis en las puntuaciones.
* Cada niña tendrá su propio perfil y progreso independiente.

## 3. Idiomas

Desde el principio se contemplarán:

* Castellano.
* Catalán.
* Inglés.

Cada actividad indicará el idioma correspondiente.

## 4. Materias y actividades

### Aprendizaje

* Matemáticas: sumas, restas, multiplicaciones, cálculo mental, problemas y quizzes.
* Castellano: lectura, escritura, vocabulario y comprensión.
* Catalán: lectura, escritura, vocabulario y comprensión.
* Inglés: vocabulario, lectura, escucha y comprensión.
* Ciencias.
* Historia.

### Creatividad y entretenimiento

* Dibujo y colorear.
* Música y reconocimiento de sonidos.
* Puzles y laberintos.
* Encuentra las diferencias.
* Sopas de letras.
* Juegos de memoria y atención.
* Chiste del día, adivinanzas y curiosidades.
* Nuevas materias y juegos que se incorporarán progresivamente.

Los juegos basados en personajes conocidos deberán respetar los derechos de autor.

## 5. Exámenes e histórico

Las pruebas educativas tendrán normalmente entre 10 y 20 preguntas, según la actividad y la edad.

Cada intento podrá registrar:

* Fecha y actividad realizada.
* Idioma y nivel.
* Número de preguntas y respuestas correctas.
* Puntuación.
* Tiempo empleado, cuando sea relevante.
* Errores y conceptos que conviene repasar.
* Identificación de la actividad para distinguir entre pruebas nuevas y repetidas.

El sistema permitirá consultar el histórico y observar la evolución a lo largo del tiempo. Los resultados servirán para adaptar las actividades, no para diagnosticar capacidades o dificultades.

## 6. Duración y organización

* Objetivo orientativo para Mireia: sesiones de 30–40 minutos.
* Actividades cortas de aproximadamente 5–8 minutos.
* Sesiones flexibles, con posibilidad de descansar o terminar antes.
* Para Sofía: sesiones adaptadas a su edad, más cortas y centradas en explorar y jugar.
* Se probará inicialmente una frecuencia de incorporación de contenido nuevo cada 3–4 días o semanalmente.

## 7. Instalación y sincronización

### Primera etapa: PWA

Convertir la web en una aplicación instalable desde la pantalla de inicio de móviles y tablets.

Preparar funcionamiento sin conexión para las actividades compatibles.

### Segunda etapa: sincronización

Utilizar una base de datos en línea, valorando Supabase, para sincronizar perfiles y resultados entre dispositivos.

El acceso será privado. Cada familia deberá tener sus datos aislados si en el futuro se amplía el proyecto a otras familias.

### Tercera etapa: Android

Cuando la web y la sincronización estén probadas, preparar una versión instalable para Android y valorar su publicación en Google Play.

## 8. Orden de desarrollo

1. Recuperar y comprobar el proyecto actual.
2. Revisar los perfiles, imágenes y juegos existentes.
3. Crear una copia de seguridad.
4. Convertir la web en PWA.
5. Preparar la base de datos, el acceso privado y la sincronización.
6. Implementar el histórico de resultados.
7. Desarrollar las primeras actividades de Matemáticas, idiomas y atención.
8. Incorporar progresivamente creatividad, ciencias, historia y otros juegos.
9. Probar el funcionamiento en móvil y tablet.
10. Preparar la aplicación Android.

## 9. Principios del proyecto

* Dar instrucciones de desarrollo paso a paso.
* No eliminar funciones existentes sin comprobar antes su uso.
* Hacer copias de seguridad antes de cambios importantes.
* Probar cada etapa antes de continuar.
* Priorizar la privacidad y la seguridad de los datos infantiles.
* Mantener una experiencia positiva, divertida y adaptada a cada edad.

## 10. Estado actual

El proyecto web inicial existe en la carpeta `peques/`. La siguiente tarea es comprobar que Codespaces abre correctamente, que los perfiles funcionan y que los juegos originales siguen operativos antes de comenzar las modificaciones de la PWA.


---

# Plan maestro actualizado — 19/10/2026

## Prioridad actual: mundo de aventuras de Mireia

Desarrollar primero el mundo de Mireia; adaptar más adelante una experiencia apropiada para Sofía. El objetivo visual es un videojuego educativo infantil con una isla de aventuras, mapa conectado por caminos, acabado 3D de juguete y colores vibrantes. La composición debe conservar la idea de isla de aventura y los puntos de interés deben ser grandes, equilibrados, fáciles de reconocer y con nombres muy legibles.

### Mapa principal: 13 puntos

Las 12 zonas educativas y el punto futuro son:
1. Mi Mates.
2. Mi Lectura.
3. Mi Escritura.
4. Mi Inglés.
5. Mi Catalán.
6. Mi Alemán.
7. Ciencias.
8. Música.
9. Biblioteca de Cuentos.
10. Mitología Griega.
11. Mitología India.
12. Juegos.
13. Área en construcción.

Ideas visuales específicas: un palacio inspirado en el Taj Mahal para Mitología India; un barco visible en un puerto dentro del mar; un avión F/A-18 en maniobra de izquierda a derecha, inclinado y con las dos alas visibles, para Ciencias. Inventar hitos visuales memorables para las demás zonas, manteniendo la coherencia del mapa.

Título de trabajo: **EL MUNDO MÁGICO DE MIREIA**. La referencia visual elegida por la usuaria está versionada en `peques/imagenes/fondomundomireia.webp`; el PNG original se conserva en la carpeta de entregables local.

## Interfaz de la pantalla del mapa

### Barra superior
- Foto/ avatar de Mireia en tamaño pequeño, arriba a la izquierda, manteniendo la identidad visual de la página actual.
- En la parte superior derecha: banderas para Español, Inglés, Catalán y Alemán.
- Mostrar fecha como DD/MM/AAAA y hora como HH:MM.
- Mostrar los contadores de estrellas doradas, plateadas y de bronce por separado.
- Añadir un botón **Salir** que vuelva a la pantalla de selección de perfil.
- Cambiar el idioma no debe reiniciar la actividad, exigir el PIN de nuevo ni borrar el progreso de la sesión.

### Elementos que se pueden retirar de la pantalla principal
- Selector «Nivel».
- Etiquetas «Practicar» y «Elige una actividad».
- Bloques actuales «Mi progreso» y «Buen trabajo» y otros resúmenes que recarguen la pantalla.
- Conservar las funciones de perfiles, PIN, idiomas, juegos y progreso existentes; revisar el código antes de eliminar cualquier función y no tocar datos guardados sin una estrategia de migración.

## Panel separado de fiestas y temporadas

La zona de «Eventos Especiales» debe ir en una columna negra independiente, a la derecha del mapa y debajo de la fila superior de marcadores y del botón Salir. No debe cubrir la isla ni las etiquetas de áreas educativas. La imagen de fondo de la isla debe guardarse sin el panel viejo incrustado: para la vista previa se conserva la parte izquierda de 1280 × 1024 px, que mantiene la etiqueta de Lengua Alemán, y se reserva a su lado una columna negra para la interfaz de eventos. La columna incluirá los trece eventos con tarjetas de las mismas dimensiones e identidad de color propia. Los eventos inactivos se verán en blanco y negro; el evento activo se iluminará con sus colores estacionales. La zona «Área en construcción» debe quedar dentro del mapa, fuera del panel y visible. El panel y su lógica deben poder reutilizarse cambiando tema, icono y actividades sin rediseñar el mapa.

Paletas iniciales:
- Halloween: naranja, negro y marrón, con ambiente otoñal.
- Navidad: rojo, verde y blanco.
- Verano: azul, amarillo y blanco.
- Semana Santa: violeta, oro y blanco.
- Sant Joan, San Sebastián, San Patricio y otras celebraciones apropiadas: colores e iconos propios.

El lanzamiento inicial debe estar tematizado para Halloween. La temporada activa se destacará en el panel; el resto permanecerá visualmente atenuado.

## Sistema de estrellas y registro

### Agregación de estrellas por área y perfil

- Cada perfil conserva contadores independientes por área: `byArea[area].gold`, `byArea[area].silver` y `byArea[area].bronze`.
- Los colores reflejan la calidad del resultado, no el nombre del área: dorada, plateada y bronce siguen los umbrales de acierto definidos abajo. Las actividades de una sola pregunta correctas al primer o último intento cuentan como 100% y suman dorada; las pruebas de varias preguntas asignan el color al resultado final.
- El marcador del perfil se calcula sumando los contadores de todas sus áreas; no se guarda como un total independiente que pueda desincronizarse.
- Cada actividad actualiza el contador del área a la que pertenece. La relación inicial es: Matemáticas → Mi Mates; Palabras y Escucha → Mi Lectura; Memoria → Juegos.
- Los perfiles siguen aislados por su clave de almacenamiento.
- El futuro registro de actividad guardará área, módulo, fecha, idioma, nivel, resultado y estrellas para mostrar qué áreas practica más y dónde obtiene mejores resultados.
- Al migrar el progreso antiguo, las estrellas se repartirán según los juegos ya guardados; cualquier resto sin área identificable se conservará bajo «Actividades anteriores».

Para actividades internas, la idea inicial de recompensa es:
- 100% de respuestas correctas: una estrella dorada.
- Más del 75% y menos del 100%: una estrella plateada.
- Del 60% al 75%, ambos incluidos: una estrella de bronce.
- Menos del 60%: sin estrella todavía y opción de repetir.

Para actividades externas, no afirmar que se conoce la puntuación del sitio externo. Se puede registrar una misión completada mediante confirmación manual y conceder una estrella por sesión/objetivo, no por cada pregunta individual. Guardar, cuando sea posible, fecha, actividad/zona, idioma, puntuación, intentos, duración y estrellas. La sincronización entre dispositivos no debe darse por existente hasta verificarla; actualmente el almacenamiento conocido usa localStorage y puede ser específico del navegador/dispositivo.

Para el quiz de cuentos de cinco preguntas: cuatro opciones por pregunta; no revelar inmediatamente cuál era la respuesta correcta. Mostrar el resultado total al final. Regla provisional para confirmar al implementarlo: 5/5 = 2 estrellas; 3–4 correctas = 1 estrella; 0–2 correctas = repetir sin premio. Esta interpretación evita la contradicción entre «una estrella si hay algún error» y «repetir si hay tres o más errores».

## Recursos educativos y desarrollo incremental

- Aprovechar recursos educativos externos para no tener que producir todas las historias, imágenes y audios desde cero.
- «Cuentos 1»: enlace a https://www.mundoprimaria.com/cuentos-infantiles-cortos.
- «Cuentos 2»: quizzes propios de cinco preguntas asociados a cuentos concretos.
- En «Mi Mates», priorizar juegos externos adecuados y registrar la misión/sesión completada manualmente cuando no exista integración verificable.
- No dar a Mireia la respuesta correcta después de cada pregunta; presentar el resultado agregado al terminar.

## Orden de trabajo acordado
1. Revisar la aplicación y su estructura actual sin modificarla inicialmente.
2. Conservar perfiles, PIN, idiomas, juegos y progreso funcionales.
3. Integrar el mapa de aventuras como pantalla principal y los 13 puntos.
4. Crear el panel separado de fiestas/temporadas.
5. Implementar estrellas, registro de misiones y pruebas internas de forma gradual.
6. Incorporar recursos externos y quizzes de cuentos.
7. Aplicar el tema Halloween, probar en móvil y ordenador y solo entonces publicar.
8. Hacer copias de seguridad antes de cambios importantes; no sobrescribir ni borrar el stash de Git sin necesidad.



## Calendario y experiencia de eventos especiales

### Apariencia y ventanas de activación

La página principal mostrará una tarjeta por evento con el nombre acordado y una imagen o portada. Cada tarjeta estará en blanco y negro cuando su periodo especial no esté activo y se iluminará con sus colores cuando la fecha actual entre en la ventana indicada. Las ventanas se repiten cada año. Para Navidad y Año Nuevo, cuyo periodo cruza el cambio de año, se considerarán activos los días desde el 15 de diciembre hasta el 2 de enero.

La fecha de activación visual es una ventana de disponibilidad educativa; no sustituye ni modifica las fechas reales de la celebración. En la ficha interior se mostrarán las fechas de la fiesta tal como se celebran (las fechas móviles, como Semana Santa, deberán indicarse según el año cuando se implemente).

### Fichas interiores

Al abrir una tarjeta, Mireia verá:
- El nombre del evento centrado en la parte superior.
- Las fechas de celebración.
- Una explicación breve y adecuada a su edad sobre la fiesta.
- Juegos y actividades relacionados, que pueden incluir fondos temáticos, cuentos, relatos u otros materiales.
- Se podrán reutilizar actividades propias ya existentes o enlazar recursos externos apropiados. Si no hay un recurso atractivo que encaje, se creará material propio.

### Eventos y ventanas acordadas

| Nombre de la tarjeta | Fechas de celebración de referencia | Ventana en que la tarjeta está activa |
|---|---|---|
| Sant Antoni y Sant Sebastià | Sant Antoni Abat: 16–17 de enero; Sant Sebastià: 18–20 de enero | 11–25 de enero |
| Carnaval & Jaia Corema | Enero–febrero; fechas variables | 26 de enero–14 de febrero |
| Diada de Baleares | 1 de marzo | 25 de febrero–5 de marzo |
| St. Jordi y Mamá | 23 de abril | 21–29 de abril |
| San Patricio | 17 de marzo | 10–20 de marzo |
| Semana Santa y Lunes de Pascua | Marzo–abril; fechas variables | 21 de marzo–21 de abril |
| Nit de Sant Joan | 23–24 de junio | 20–25 de junio |
| Vacaciones de Verano | Junio–septiembre | 1 de julio–7 de septiembre |
| Fiesta nacional de España | 12 de octubre | 7–14 de octubre |
| Halloween | 31 de octubre | 15 de octubre–5 de noviembre |
| Puente de la Inmaculada | 6–8 de diciembre | 1–12 de diciembre |
| Navidad & Año Nuevo | 24 de diciembre–1 de enero | 15 de diciembre–2 de enero |
| Los Reyes Magos | 5–6 de enero | 3–10 de enero |

Los periodos anteriores son los acordados para la disponibilidad especial; no mostrar numeración en las tarjetas. La primera implementación conservará los trece eventos y estos nombres. Cualquier celebración adicional será una propuesta pendiente de valoración, no se añadirá automáticamente.

---

## Actualización 25/10/2026 — Naruto: desafío ninja

### Estado

- Nuevo juego `peques/naruto-matematico.html` terminado y probado en local.
- 5 niveles: Muy fácil, Fácil, Medio, Difícil y Élite.
- 3 modos: Sumas, Restas y Mixtos.
- 10 retos por partida, estrellas, resultado, sonidos Web Audio y progreso V3.
- Fondo de Konoha, Naruto animado y Gaara en pixel art.
- Tarjeta nueva en `peques/mi-mates.html` y acceso desde `peques/index.html` para el nivel 7.
- QA responsive a 320, 390 y 1000 px sin overflow horizontal.
- Informe completo en `qa/naruto-2026-10-23/INFORME.md`.

### Publicación

- Publicado en GitHub Pages el 25/10/2026.
- Verificado en producción con Guest: índice, Mi Mates y juego de Naruto.
- Retirada de «Partido de sumas y restas» publicada también para Guest y Mireia.

### Pendiente

- Probar el flujo real de Mireia con PIN en producción.

### Reglas que se mantienen

- No subir `qa/`, `AGENTS.md`, `.opencode/` ni `*.antes-niveles.*`.
- Mantener las reglas de estrellas de Penalti Matemático.
- Usar las claves V3 compartidas; no crear un progreso paralelo.
- Conservar el estilo, los colores y el idioma existentes.
---

## Actualización 25/10/2026 — retirada de «Partido de sumas y restas»

- Eliminado de Mi Mates para Guest y Mireia.
- Retiradas la tarjeta, la pantalla de juego, los balones y la lógica JavaScript del partido.
- Se mantienen Sumas, Restas, Retos mixtos, Penalti matemático y Naruto.
- Se retiraron de `ui-language.js` las traducciones específicas del título y las instrucciones del partido.
- QA responsive a 320, 390 y 892 px sin overflow horizontal; consola limpia.
- Informe: `qa/mi-mates-2026-10-25/INFORME.md`.

---

## Actualización 26/10/2026 — Naruto: sin brazo, kunais en los carteles y música de partida

### Cambios

- Eliminado por completo el brazo animado de Naruto: HTML, CSS y JavaScript. El lanzamiento sale de la zona de la mano izquierda.
- Los fallos ya no lanzan el kunai al suelo: se clava en el cartel del nombre.
  - 1.er fallo: cartel de Gaara.
  - 2.º fallo: cartel de Naruto.
  - 3.er fallo: cartel de Gaara.
  - 4.º y siguientes: Gaara o Naruto al azar.
- Los kunais de los carteles se acumulan y solo se limpian al empezar partida o volver al setup.
- Los aciertos siguen dejando el kunai en el suelo, junto a la arena de Gaara, con 9 variantes.
- Tiempo de vuelo del kunai: 1–2 s según el tamaño de pantalla.
- La pantalla de resultado espera 6,5 s desde la última respuesta; el remate final de 9+ aciertos ocurre dentro de ese margen.
- Gaara un 25 % más grande y Naruto un 10 % más grande, con el kunai ajustado.
- Música separada:
  - Setup: `audios/naruto-theme.mp3`.
  - Partida: `audios/naruto-guitar-cover.mp3` (123.983 bytes).
  - La música de setup se detiene al entrar al juego; la de partida se detiene en el resultado; al reintentar vuelve la de partida y al cambiar de nivel vuelve la de setup.
  - El botón de sonido silencia y reanuda la pista de la pantalla actual, sin solapar ambas.

### Pruebas

- Brazo eliminado: 0 referencias a `naruto-arm`; `noArm=True` en las cuatro partidas de prueba.
- Secuencia de fallos comprobada: Gaara → Naruto → Gaara → aleatorio; contadores 1, 2, 3 y 4; sin kunais de suelo en los fallos.
- Resultados: 10/10 oro, 9/10 plata, 8/10 plata; 6/10 bronce con cuatro fallos.
- Tiempo de resultado medido: 6516–6603 ms en movimiento normal y 6503–6559 ms con movimiento reducido.
- Música comprobada en setup, partida, resultado, reintento y cambio de nivel; sin solape y sin errores de consola.
- Responsive: 320×568, 390×844, 568×320, 844×390, 768×1024, 1024×768 y 1180×820; sin overflow horizontal y respuestas visibles. Se mantiene un scroll vertical de 21 px en 320×568 y un solape leve Gaara–cartel en 768×1024, con el cartel por encima y legible.
- QA: `qa/naruto-mejoras-2026-10-25/ADENDA-2026-10-25-brazo-musica.md` y capturas en `qa/naruto-mejoras-2026-10-25/shots6/`.

### Publicación

- Commit `5215fdc` («Naruto: quita el brazo, kunais en carteles y musica de partida») publicado en `origin/main`.
- GitHub Pages construyó correctamente el commit `5215fdc`.
- Verificado en producción con Guest:
  - `naruto-arm` ausente.
  - `naruto-guitar-cover.mp3` carga con HTTP 200 y 123.983 bytes.
  - Setup reproduce `naruto-theme`; al entrar al juego se pausa y suena `naruto-guitar-cover`; sin errores de consola.
- La copia de seguridad se creará después de publicar, conservando las copias anteriores.

### Copia de seguridad

- Carpeta: `C:\Users\Usuario\Downloads\MiMundo_backup_2026-10-26_naruto-sin-brazo`.
- ZIP: `C:\Users\Usuario\Downloads\MiMundo_backup_2026-10-26_naruto-sin-brazo.zip`.
- Se conservan `MiMundo_backup_2026-10-25_sin-partido` y las copias anteriores.

### Pendiente

- Probar el flujo real de Mireia con PIN en producción.
- Revisar una partida completa en un móvil real.

---

## Actualización 28/10/2026 — Naruto: acción, sonido, kunai en la base, reparto aleatorio y movimiento reducido

### Cambios

- Nueva animación de acción de Naruto (`peques/imagenes/naruto-action-sheet.png`, 11 frames, 150 ms por frame, 1,65 s) que sustituye temporalmente a `naruto-run.webp` en cada respuesta.
- La acción se mantiene hasta que el kunai llega a Gaara o al cartel del nombre; después vuelve el sprite de carrera antes de que aparezca el siguiente reto.
- Fondo de la acción transparente (PNG con alfa), sin caja negra.
- Altura de Naruto en la acción ajustada a la del sprite de carrera: 112,9 px frente a 113,1 px (ratio 1,002).
- Sonido `audios/kunai-throw.mp3` sincronizado con el frame de lanzamiento (1500 ms; frame 10 de la acción).
- Kunai de fallo: la punta se clava en el color de la base del cartel del nombre (borde inferior), con el mango colgando por debajo; ya no cruza las letras ni flota.
- Los kunais de cartel se acumulan y solo se limpian al empezar partida o volver al setup.
- Reparto de carteles aleatorio y equilibrado: `nextMissTarget()` usa bolsas de 4 (2 Gaara + 2 Naruto) barajadas; en 8 fallos, 4 y 4, sin acumular todos en el mismo cartel.
- Tiempos de vuelo ajustados para que el kunai aterrice antes de los 3000 ms del siguiente reto: acierto `950 + 450 * escala`, fallo `900 + 450 * escala`, remate final `1100 + 750 * escala`.
- Movimiento reducido: la acción y el vuelo del kunai son feedback esencial y se mantienen aunque el sistema pida reducir movimiento; el resto de animaciones decorativas sigue respetándose. El remate final también se ejecuta.
- Cache-busting del nuevo asset: `naruto-action-sheet.png?v=20261028a`.

### Pruebas

- Guest 10/10: ORO, suma 1 estrella (15 → 16 en la última pasada), resultado a 6,5 s, `errors=[]`.
- Acción visible a 1500 ms y 2500 ms; oculta a 2900 ms en móvil y a 3100 ms en escritorio, con la carrera visible y el siguiente reto ya en pantalla.
- Fallo móvil: acción visible a 2500 ms con el kunai en vuelo; a 3100 ms la carrera ha vuelto y el kunai está clavado (`nameKunais=1`).
- Punta del kunai dentro del borde inferior del cartel a 390×844 y 1024×768; capturas `mobile8-*` y `desktop8-*`.
- 8 fallos seguidos: 4 Gaara / 4 Naruto; cada kunai aterrizó en el cartel anunciado (`miss-target-random.json`, `miss-target-random-final.png`).
- Movimiento reducido: acción visible a 800 ms y 2500 ms (frame 10), carrera a 2900 ms; fallo con kunai en vuelo a 2500 ms y `nameKunais=1` a 3100 ms; `errors=[]` (`reduced-motion.json`, `reduced-flight.json`, capturas `reduced-*`).
- Offline local con HTTPS/WSS bloqueados y `file://`: solo recursos locales, acción visible a 800 ms, carrera y siguiente reto a 2,9 s, sin errores.
- QA: `qa/naruto-mejoras-2026-10-25/ADENDA-2026-10-25-brazo-musica.md`, sección 8.

### Publicación

- **Pendiente de aprobación del usuario.** No se ha hecho commit ni push; la producción sigue en `5215fdc`.
- La copia de seguridad se creará después de publicar, conservando las copias anteriores.

### Pendiente

- Aprobación del usuario y publicación.
- Probar el flujo real de Mireia con PIN en producción.
- Revisar una partida completa en un móvil real.

## Actualización 28/10/2026 — Naruto: acción +50 %, Gaara −15 % y ajuste del recorte en 500 px

### Cambios

- La animación de acción de Naruto (`.naruto-action`) es un 50 % más grande: `height: 146.25%` (antes 97,5 %) y `left: calc(50% + max(12px, 10%))` para no recortar el fotograma más ancho en el borde izquierdo del stage. Se mantienen duración, keyframes, proporción 288:268, posición inferior y sprite de carrera.
- Gaara es un 15 % más pequeño en general: las tres anchuras de `.fighter-gaara` pasan al 85 % (base `clamp(127.5px, 36.125%, 318.75px)`, móvil `clamp(117.3px, 36.125%, 202.3px)`, landscape bajo `clamp(106.25px, 34%, 202.3px)`). No cambian nameplates, escudo de arena, posiciones ni el resto del layout.
- Sin cambios en reparto aleatorio, tiempos, sonido, kunai en la base, movimiento reducido, Guest/offline ni cache-busting.

### Pruebas

- Medidas en 320×568, 390×844, 500×805, 568×320, 720×900, 768×1024, 1024×768 y 1180×820: acción ×1,50 (1,4998–1,5001); Gaara ×0,85 (0,8500).
- A 390×844 la acción mide 187,23×174,23 px y Gaara 131,48 px (antes 154,69 px). El margen izquierdo mínimo es +0,79 px a 390 y +1,02 px a 500; ya no hay solape ni recorte en ningún viewport medido. El fix también corrigió 720×900, que antes quedaba a −2,96 px.
- Acción visible a 800 y 2500 ms; oculta y carrera visible a ~3050 ms. Fallo con kunai en vuelo a 2500 ms y `nameKunais=1` a 3100–3150 ms.
- Guest 10/10: ORO, +1 estrella, `errors=[]`; también a 500×805 (19→20). 8 fallos 4 Gaara / 4 Naruto y `match=true`; movimiento reducido y `file://` sin errores; escudo de arena dentro del stage y sin solapar carteles.
- QA: `qa/naruto-mejoras-2026-10-25/ADENDA-2026-10-25-brazo-musica.md`, sección 9; datos `qa-size-*` en `qa/naruto-mejoras-2026-10-25/shots6/`.

### Publicación

- Publicado junto con la pausa final en `52dabb8` (28/10/2026).
- Copia creada en `C:\Users\Usuario\Downloads\MiMundo_backup_2026-10-28_naruto-accion` (ZIP de 10,2 MB; sin `.git` ni `qa/` completa), conservando las copias anteriores.

### Pendiente

- Probar el flujo real de Mireia con PIN en producción.
- Revisar una partida completa en un móvil real.

## Actualización 28/10/2026 — Naruto: pausa de 5 s con Gaara caído antes del resultado

### Cambios

- En `finishGame()` se añade `const FINISHER_HOLD_MS = 5000;` y el helper `finish(extraHoldMs)` suma esa espera solo en el remate final (`score >= 9`): `launchKunai(true, true).then(function () { finish(FINISHER_HOLD_MS); })`.
- La pausa empieza cuando termina la caída de Gaara, no al lanzar el kunai. El resto de caminos mantiene el mínimo de 6,5 s desde la última respuesta.
- Sin cambios en animaciones, sonido, kunai, reparto aleatorio, movimiento reducido ni layout.

### Pruebas

- 500×805: respuesta→caída 4 930,5 ms; caída→resultado 6 763,2 ms; respuesta→resultado **11 693,7 ms**; espera tras la caída **5 051,8 ms**.
- 390×844: 4 829,5 / 6 754,8 / **11 584,3** / **5 052,0** ms.
- A los ~9 s la pantalla de juego sigue activa, Gaara caído visible y el resultado no ha aparecido.
- 8/10: 6 554,1 ms (PLATA); 0/10: 6 553,6 ms; Mireia 0/10: 6 560,7 ms. Sin espera extra.
- Guest 10/10: ORO, +1 estrella, `errors=[]`; clic bloqueado durante la espera; acción/kunai/sonido y movimiento reducido sin errores.
- QA: `qa/naruto-mejoras-2026-10-25/ADENDA-2026-10-25-brazo-musica.md`, sección 10; datos `qa-hold-qa-*` en `qa/naruto-mejoras-2026-10-25/shots6/`.

### Publicación

- Publicado en `52dabb8` (`Naruto: accion, sonido, tamanos y pausa final con Gaara caido`) en `origin/main`; GitHub Pages sirvió el cambio.
- Verificado en producción con Guest 10/10 a 500×805: respuesta→resultado **11 681,5 ms**, espera tras la caída **5 050,3 ms**, ORO y `errors=[]`. La hoja de acción responde HTTP 200 con 328.448 bytes.
- Mireia en producción redirige al login sin sesión (protección por PIN), como estaba diseñado; el smoke test local de Mireia 0/10 pasó con 6 560,7 ms y `errors=[]`.
- Copia creada en `C:\Users\Usuario\Downloads\MiMundo_backup_2026-10-28_naruto-accion` (ZIP de 10,2 MB; sin `.git` ni `qa/` completa), conservando las copias anteriores.

### Pendiente

- Probar el flujo real de Mireia con PIN en producción.
- Revisar una partida completa en un móvil real.

## Actualizacion 30/10/2026 - Formato vertical escolar y progresion de restas

### Cambios

- peques/naruto-matematico.html: niveles con rangos separados de resta (min/max) y suma (addMin/addMax): resta 0-9 / 0-20 / 1-50 / 1-99 / 100-1000; suma 0-10 / 0-50 / 11-99 / 100-499 / 500-1000. verticalOperation() con role=img y aria-label; niveles 2-5 en vertical, nivel 1 horizontal. Tarjetas muestran Restas y Sumas.
- peques/penalti-matematico.html: mismos rangos; nivel 1 horizontal centrado; niveles 2-5 verticales con linea de guiones del ancho correcto; role=img y aria-label; botones de nivel con rangos en title/aria-label.
- peques/mi-mates.html: 5 niveles (Muy facil, Facil, Medio, Alto, Experto) con subMin/subMax, addMin/addMax y vertical; eliminada la rama especial de facil; tarjetas con Restas y Sumas; ayuda actualizada.
- Sin cambios en estilo general, animaciones, sonido, kunai, reduced-motion ni FINISHER_HOLD_MS.

### Pruebas

- Local con servidor 8767 y CDP 9222, perfil guest: niveles 1 horizontal y 2-5 verticales; restas no negativas; sumas en rango; 1000 - 999 a 320 px sin desbordar.
- Tamanos revisados: 320x568, 390x844, 500x805, 1024x768 y 1180x820; sin scroll horizontal.
- Consola sin errores reales (solo favicon.ico previo).
- Produccion verificada con Guest y con PIN de Mireia: restas y sumas correctas en los tres juegos.

### Publicacion

- Commit a8e9aa2 publicado en origin/main; GitHub Pages sirve la nueva version.
- Verificado en produccion: Naruto, Penalti y Mi Mates con ?profile=guest sin errores de consola; perfil Mireia protegido por PIN como estaba disenado.

---

## Actualización 31/10/2026 — Halloween y Puzzles Mireia

### Halloween

- Título «Halloween» al doble de tamaño (`clamp(4.4rem,14vw,8.4rem)`) y colocado encima del vídeo de la calabaza.
- Tira de hojas de otoño (`peques/halloween-assets/hojas-otono.png`) superpuesta en la parte inferior del vídeo para tapar la marca «Free AI Preview».
- Botón de música en la cabecera de Halloween, junto a la fecha: silencia o activa `halloweenBGmusic.mp3` y guarda la preferencia en `halloweenMusicMuted`.
- Juego de memoria de la Familia Addams con `peques/halloween-assets/addams-theme.mp3` y botón propio de silencio; preferencia en `addamsMusicMuted`.
- Verificado en local a 892×800, 390×844 y 320×700, y en producción con `?profile=guest`: sin desbordamiento horizontal ni errores de consola.
- Commit `5215ea0` publicado en `origin/main`.

### Juegos: Puzzles Mireia

- Nuevo juego `peques/puzzles-mireia.html` (15 puzzles con imágenes integradas y progreso por perfil en `puzzlesMireiaDone_v1_<perfil>`).
- Añadido como primer módulo del área `Juegos` (`peques/areas-test.html?area=juegos&profile=...`), con etiqueta NEW visible para los perfiles `mireia` y `guest`.
- El módulo abre el juego en la misma pestaña con el perfil en la URL; el juego incluye un enlace «← Volver a Juegos» que conserva el perfil.
- Se carga `auth-guard.js` en el juego para mantener la protección por PIN del perfil Mireia; Guest entra directamente.
- Verificado en local y producción: módulo primero, badge NEW solo para Mireia y Guest, enlace y retorno correctos, partida iniciada con 18 piezas, sin errores de consola ni desbordamiento a 390 px.
- Commits `1818d91` y `f7fdb14` (ajuste de la pista en móvil) publicados en `origin/main`.
- Producción: `https://msm-srm.github.io/Aprender-es-divertido-/peques/areas-test.html?area=juegos&profile=guest` y `https://msm-srm.github.io/Aprender-es-divertido-/peques/puzzles-mireia.html?profile=guest`.

### Backup

- Copia de seguridad `C:\Users\Usuario\Downloads\MiMundo_backup_2026-10-31.zip` y resumen `C:\Users\Usuario\Downloads\MiMundo_update_chatgpt_2026-10-31.md` generados el 31/10/2026.

---

## Actualización 01/11/2026 — Cuentos Julia D. en Lengua Inglés

### Página nueva: Cuentos Julia D.

- Nueva página `peques/cuentos-julia-d.html` (HTML, CSS y JS propios, sin dependencias) con los 8 cuentos de Julia Donaldson en inglés: Stick Man, The Gruffalo, The Gruffalo's Child, Room on the Broom, The Baddies, Jonty Gentoo: The Adventures of a Penguin, The Trunk and the Skunk y A Squash and a Squeeze.
- Cada portada es un enlace que abre el cuento correspondiente en `read.studio` (los 8 enlaces, en orden, en pestaña nueva con `target="_blank"` y `rel="noopener noreferrer"`).
- Portada general JDAS arriba (`peques/imagenes/jd-stories/portada.jpg`) y grid responsive de tarjetas: 2 columnas a 390 px, 1 a 320 px y 4 en escritorio.
- Botón «← Volver» uniforme con el resto del sitio: `mundo-mireia.html?avatar=restored&profile=<perfil>`.
- Sin `localStorage` propio todavía: la página no guarda progreso ni suma estrellas.

### Imágenes

- Carpeta nueva `peques/imagenes/jd-stories/` con 9 ficheros JPG: `portada.jpg` y las 8 portadas de los cuentos (492.449 bytes en total).
- Material original en `Downloads\ENGLISH - Julia Donaldson\`; los dos PDF («FINAL JD Big 8 Activity Pack» y «Room on the Broom Activity Sheets») quedan como material futuro, sin usar todavía.

### Tarjeta en Lengua Inglés (`peques/idiomas.html`)

- Cuarta tarjeta del área, colocada en **primera posición**: «Cuentos Julia D.» con la portada JDAS y el subtítulo «Los 8 cuentos para leer en inglés».
- Solo aparece cuando el idioma activo es inglés (`language.key==='ingles'`, también sin `?lang=` en la URL); en catalán y alemán no se muestra.
- Badge «NEW» rojo pulsante en la esquina superior derecha (`aria-hidden="true"`), con `@media (prefers-reduced-motion: reduce)` para desactivar la animación.
- Enlaza a `cuentos-julia-d.html?profile=<perfil>` en la misma pestaña.
- Grid propio solo en inglés (`#modules.has-jd`, mínimo 190 px) para que quepan las 4 tarjetas; los colores de Palabras, Escucha y Frases se mantienen con `button.module:nth-of-type(...)`.

### Perfiles

- Accesible para `guest` (sin PIN) y `mireia` (con PIN, vía `auth-guard.js`).
- Sofía no tiene acceso al mapa, así que no llega a esta zona.

### Pruebas

- Local (servidor 8767): 9 recursos a 200, 8 tarjetas con sus imágenes y los 8 enlaces en orden, sin errores de consola.
- Escritorio 1280, móvil 390×844 y 320×568: sin scroll horizontal, títulos legibles y badge NEW visible dentro del cuadrado.
- `idiomas.html?lang=en`: 4 tarjetas con «Cuentos Julia D.» en primera posición; `?lang=ca` y `?lang=de`: 3 tarjetas y sin `has-jd`.

### Publicación

- Publicado en `origin/main` el 01/11/2026; GitHub Pages sirve la página y la tarjeta nueva.
- Copia de seguridad en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-01_cuentos-julia-d`.

### Pendiente

- El badge NEW ya es automático: se oculta solo a las 24 h de la primera apertura por perfil (ver «Norma NEW 24h»).
- Sumar el progreso a `byArea.ingles` si se quiere integrar con el marcador del mapa.
- Posibles actividades con los 2 PDF del material original.

---

## Actualización 02/11/2026 — Norma NEW 24h

### Norma del sitio

- En todo juego o área nueva, la pegatina NEW se muestra mientras el perfil no haya abierto el juego por primera vez o dentro de las 24 h siguientes a esa primera apertura; después desaparece sola.
- La norma se aplica por perfil: cada perfil tiene su propio estado y puede seguir viendo el badge aunque otro ya haya abierto el juego.

### Clave canónica

- Clave `mundoAprendizajeNewSeen_<slugJuego>_<perfil>` con el timestamp en milisegundos de la primera apertura.
- El juego la escribe en su carga si todavía no existe; la tarjeta del área la lee para decidir si muestra el badge.
- `try/catch` obligatorio en lectura y escritura: si `localStorage` falla, el badge se mantiene visible.
- Una clave por perfil; no se comparte entre `guest`, `mireia` ni futuros perfiles.

### Implementación actual

- `peques/cuentos-julia-d.html` escribe `mundoAprendizajeNewSeen_cuentos-julia-d_<perfil>` al cargar, solo si la clave no existe.
- `peques/idiomas.html` lee esa clave en `renderModules()` y calcula `showNew`: visible si no hay clave o si han pasado menos de 86.400.000 ms (24 h); si no, la tarjeta se pinta sin `<span class="jd-new">`.
- El resto de la tarjeta no cambia: sigue en primera posición del área de inglés y el clic abre el juego con el perfil en la URL.

### Para futuros juegos

- Copiar el patrón cambiando `<slugJuego>` en ambos lados: escritura en la carga del juego y lectura en la tarjeta del área.
- Mantener el umbral de 86.400.000 ms y el valor por defecto visible ante cualquier error.

### Limpieza

- Retirados 2 harness temporales de pruebas `qa/_tmp-*.html`; no afectan al repositorio publicado.

---

## Actualización 02/11/2026 — Copia de seguridad del progreso

### Página nueva: Mi progreso

- Nueva página `peques/mi-progreso.html` (HTML, CSS y JS propios, sin dependencias) con resumen del progreso del perfil, exportación e importación de la copia y zona de borrado.
- El perfil se elige con `?profile=mireia|sofia|guest`; si el valor no es válido se usa `mireia`. Carga `auth-guard.js` como el resto del sitio (Guest entra sin PIN; en local las páginas se abren sin sesión).
- Resumen: oro, plata y bronce sumados de `byArea`, puzzles completados `n/15`, retos (`rounds`), actividades distintas (`Object.keys(byGame).length`) y desglose por área con el total de estrellas de cada una.
- El enlace «← Volver» lleva a `index.html?profile=guest` en Guest y a `mundo-mireia.html?avatar=restored&profile=<perfil>` en Mireia y Sofía.

### Qué guarda la copia (whitelist)

- Solo las claves del perfil abierto:
  - `mundoAprendizajeProgressV3_<perfil>` (estrellas, retos, `byGame` y `byArea`).
  - `puzzlesMireiaDone_v1_<perfil>`.
  - `halloweenPaintDiscover:v2:<perfil>`.
  - `mundoHalloweenSeenV1_<perfil>`.
  - `mundoAprendizajeUiLanguageV1_<perfil>`.
  - `mundoAprendizajeNewSeen_<slugJuego>_<perfil>` (avisos NEW, cualquier slug).
- Queda fuera la sesión `mundoAprendizajeSession_<perfil>` y cualquier clave de otro perfil. El idioma de la interfaz sí se incluye en la copia (se restaura tal cual); en el borrado total, en cambio, se conserva.
- Al importar se valida el sobre, se comprueba cada clave contra la whitelist del perfil y se exige JSON válido en las claves que lo son (`Progress`, `puzzles`, `halloweenPaint`, `HalloweenSeen` y `NewSeen`). Las claves ajenas, las que no son texto o las que no parsean se ignoran y se informa del recuento. Si el archivo es de otro perfil se pide confirmación antes de escribir; al terminar se recarga la página.

### Formato del archivo

- JSON con este sobre y un objeto plano `clave → valor` con los valores tal cual están en `localStorage`:

```json
{
  "format": "mi-mundo-progreso",
  "version": 1,
  "profile": "guest",
  "exportedAt": "2026-11-02T13:25:14.015Z",
  "data": { "clave": "valor" }
}
```

- Nombre del archivo: `mi-mundo-progreso-<perfil>-AAAA-MM-DD.json`.
- Se rechaza cualquier archivo con otro `format`, con `version` distinta de 1 o sin bloque `data`.

### Borrado por área

- Un botón por área con progreso (los de 0 estrellas aparecen desactivados). Pide una confirmación y, si se acepta:
  - pone a cero `byArea[área]` (`{gold:0,silver:0,bronze:0}`);
  - elimina de `byGame` los contadores del área: la clave exacta, las que empiezan por `área_` y los alias antiguos (`math` para Mates; `words`, `listen`, `repeat` y `stories` para Lectura; `memory` para Juegos);
  - recalcula `stars` sumando todas las áreas y vuelve a pintar el resumen.
- El resto de áreas y sus contadores no se tocan.

### Borrado total

- Doble confirmación: un `confirm` y después escribir `BORRAR` en un `prompt` (se acepta en mayúsculas o minúsculas).
- Borra todas las claves de la whitelist del perfil menos el idioma; nunca toca la sesión ni claves de otros perfiles. Recarga la página al terminar.
- Los avisos de resultado se muestran en la propia página (`aria-live`) y en el diálogo final.

### Accesos

- Mapa (`peques/mundo-mireia.html`): botón «💾 Progreso» en el HUD, con el `href` reescrito por JS a `mi-progreso.html?profile=<perfil>`.
- Inicio (`peques/index.html`): enlace «💾 Copia de seguridad» bajo el selector (perfil `guest`) y otro en la pantalla de Sofía (perfil `sofia`).

### Pruebas

- Local (servidor 8767): 58 comprobaciones automatizadas, todas correctas. Las 3 primeras discrepancias fueron del arnés de pruebas, no del sitio (codificación de acentos en el script y filtro de claves al verificar la importación).
- Cubierto: resumen a 0 con el perfil limpio, exportación con las 6 claves de la whitelist sin sesión ni otros perfiles, importación que restaura las 6 con los mismos valores, borrado por área y total, y clic real desde el mapa y desde el inicio con el perfil correcto.
- Sin errores de consola ni respuestas ≥ 400 en `mi-progreso.html`, `mundo-mireia.html` e `index.html`.

### Publicación

- Publicado en `origin/main` el 02/11/2026 y servido por GitHub Pages.
- Copia de seguridad en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-02_progreso`.

---

## Actualización 03/11/2026 — Módulo compartido de progreso (fase 1)

### Motivo

- La carga, el recálculo de estrellas y el guardado estaban copiados en 8 páginas. Un arreglo en una no llegaba a las demás.
- Fase 1: crear el módulo común y migrar las 5 páginas de área simples. Index, Naruto y Penalti quedan para la fase 2.

### Módulo nuevo: `peques/progress-shared.js`

- Script clásico sin dependencias que expone `window.MiProgreso`.
- `key(perfil)`: `mundoAprendizajeProgressV3_<perfil>`.
- `load(perfil)`: lectura tolerante con try/catch; objetos vacíos si no hay datos o el JSON está roto; conserva campos desconocidos.
- `recalc(datos)`: recalcula `stars` sumando oro, plata y bronce de todas las áreas, con la misma fórmula que había.
- `persist(perfil, datos)`: recalcula y guarda con try/catch (si la cuota falla, la partida sigue en memoria).
- `area(datos, clave)`: crea y normaliza el área activa (`gold`, `silver`, `bronze` a números ≥ 0) y devuelve la referencia.

### Páginas migradas

- `mi-mates.html`, `mi-lectura.html`, `mi-escritura.html`, `areas-test.html` e `idiomas.html`.
- Cada una carga `progress-shared.js` antes de su script y sustituye su carga/guardado duplicado por `MiProgreso.load/persist`; los incrementos de retos, `byGame` y la referencia `scores` se mantienen igual. No cambian textos, estilos, claves ni forma del JSON.
- `areas-test.html` conserva el bonus de historia (+2/+1 oro) antes de guardar.

### Pruebas

- Local (servidor 8767, perfil guest): se sembró un progreso conocido y se provocó un guardado en cada una de las 5 páginas.
- Resultado en las 5: `MiProgreso` cargado, marcador sembrado visible, área correcta +1 oro, `rounds` +1, `byGame` con la misma clave que antes, `stars` recalculado (7 → 8) y resto de áreas intactas.
- JSON corrupto en `mi-lectura.html`: la página arranca en 0 sin errores y el módulo devuelve un objeto válido.
- `mi-progreso.html` sigue leyendo el mismo esquema.

### Fase 2 (completada el 04/11/2026)

- Migradas `index.html`, `naruto-matematico.html` y `penalti-matematico.html` al módulo común (`MiProgreso.load/persist`), con pruebas equivalentes por página.

### Puzzles Mireia: imágenes fuera del HTML y progreso conectado

- `peques/puzzles-mireia.html` pasa de **1.962.670 bytes a 20.861 bytes**: las 19 imágenes que estaban en base64 (15 puzzles + 4 cajas de regalo) se han extraído a `peques/imagenes/puzzles/` (1.422,6 KB en total, JPG individuales y cacheables).
- Nombres: `puzzle-NN-<id>.jpg` para los 15 puzzles y `gift-1..4.jpg` para las cajas. El array `PUZZLES` y `GIFT_IMAGES` apuntan a esas rutas relativas.
- Al completar un puzzle **nuevo** se suma también 1 estrella de oro al área `juegos` de `mundoAprendizajeProgressV3_<perfil>` (`rounds` +1 y `byGame.juegos_puzzles` +1) mediante `progress-shared.js`; el progreso de puzzles (`puzzlesMireiaDone_v1_<perfil>`) se mantiene como estaba.
- Repetir un puzzle ya completado no vuelve a sumar estrella. Los puzzles completados antes de este cambio no reciben estrella retroactiva.
- Pruebas locales: 19/19 imágenes a 200, cajas de regalo cargadas, primer `finish()` → 1 oro / 1 reto / `juegos_puzzles`, segundo `finish()` sin cambios, `done` con el id completado.

### Publicación

- Commit y push de la fase 1 y de los puzzles publicado el 03/11/2026 (`246ec0f` y el commit de puzzles).

---

## Actualización 03/11/2026 — Idiomas por perfil y limpieza de backups

### Idioma unificado por perfil

- `ui-language.js` usa `mundoAprendizajeUiLanguageV1_<perfil>` y escribe también el espejo `mundoAprendizajeLanguage`; al arrancar, si el perfil no tiene clave, usa el espejo global y después español.
- `index.html` expone `window.MiIdioma` (`apply`/`current`) desde su sistema de idiomas (que vive en un IIFE) y guarda el idioma del perfil al cambiarlo. Al entrar en un perfil, `selectProfile` aplica su idioma guardado (o el global) antes de mostrar la pantalla; funciona también cuando el perfil aún no tiene clave propia.
- `naruto-matematico.html` y `penalti-matematico.html` cargan `ui-language.js` al final. El selector se monta en `.topbar-right` (Naruto) y `.back-row` (Penalti), con ajuste responsive a 390 px sin desbordamiento.
- Diccionario ampliado para Naruto y Penalti: títulos, enlaces de vuelta, niveles (`Muy fácil`…`Élite`), modos (`Mixtos`), ayudas, HUD (`Nivel`, `Reto`, `Aciertos`, `Tiro`, `Goles`) y textos dinámicos de resultado (`Has acertado…`, `Has marcado…`, metadatos y total de estrellas) en EN/CA/DE. Los textos dinámicos se traducen también cuando el juego los inserta después de cargar.
- `idiomas.js` era huérfano (sin referencias) y se ha retirado.

### Limpieza de backups

- Movidos a `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-03_limpieza\peques\` y retirados del repo: `index.antes-perfiles.html`, `index-main back up.html`, `index-backup.v3.html`, `mi-mates.antes-niveles.html`, `naruto-matematico.antes-accion.html`, `ui-language.antes-niveles.js` e `idiomas.js`.
- Comprobación SHA-256 de las 7 copias antes de borrar: todas idénticas.
- Se conservan `indexOK.html` y `halloween-libro-original.html` (no estaban en el lote acordado). Ambos se revisaron el 04/11/2026: `indexOK.html` se sustituyó por una copia fechada y `halloween-libro-original.html` se retiró por ser un redirect sin uso.

### Pruebas

- Local (servidor 8767, Chrome CDP): 21/21 comprobaciones en index, Naruto y Penalti.
  - Index: EN escribe clave global y de perfil; perfil con CA impone CA sobre global EN; sin clave de perfil usa el global DE; 0 errores JS.
  - Naruto: EN en título, enlaces, rangos, selector de 4 banderas y HUD; cambio a CA persiste y se recuerda al recargar; 1280 y 390 px sin desbordamiento horizontal; 0 errores JS.
  - Penalti: DE en título, h1, etiquetas, niveles y HUD (`Schuss`, `Tore`); cambio a EN persiste y se recuerda; emoji ⚽ conservado; 1280 y 390 px sin desbordamiento; 0 errores JS.
  - Pruebas de cadenas dinámicas de resultado en EN/CA/DE: 11 casos × 3 idiomas correctos.
  - Smoke test de las otras 8 páginas que cargan `ui-language.js` (`mi-mates`, `mi-lectura`, `mi-escritura`, `areas-test`, `idiomas`, `mi-progreso`, `mundo-mireia`, `evento-especial`): 8/8 con `lang=en`, selector y 0 excepciones.
- Capturas en `qa/shots-i18n/` (Naruto EN 1280/390 y Penalti DE 1280/390).
- Arneses reutilizables: `qa/tools/i18n-test.ps1`, `qa/tools/dynamic-i18n-test.ps1` y `qa/tools/smoke-ui-language.ps1`.

### Publicación

- Publicado en `origin/main` el 03/11/2026 y servido por GitHub Pages.

---

## Actualización 04/11/2026 — Fase 2 del módulo de progreso

### Motivo

- Las 3 páginas que aún duplicaban la carga y el guardado del progreso (`index.html`, `naruto-matematico.html` y `penalti-matematico.html`) usan ya `progress-shared.js`. Con esto, las 8 páginas que guardan progreso comparten clave, lectura tolerante y guardado.

### Cambios

- `index.html`: carga `progress-shared.js` antes de su script; `loadProgress()` usa `MiProgreso.load(currentProfile)` y `saveProgress()` usa `MiProgreso.persist(currentProfile, progress)`. Se conserva `normalizeProgress` con la migración legacy de estrellas planas a áreas (`GAME_AREAS` y `anteriores`).
- `naruto-matematico.html`: `MiProgreso.load(profileId)` y `MiProgreso.area(profileProgress, 'mates')` al arrancar; `MiProgreso.persist` al terminar. Se mantiene una sola escritura por partida, `mates_naruto_<nivel>` y los umbrales.
- `penalti-matematico.html`: mismo cambio con `mates_penalti_<nivel>` y `matchFinished` para no guardar dos veces.
- No cambian claves, forma del JSON, textos, estilos, i18n ni tiempos de juego.

### Pruebas

- Index (Sofía): +1 oro en mates, retos 7→8, `byGame.math` 2→3, estrellas 10→11, campo desconocido conservado; migración legacy (5 estrellas → mates 2, lectura 2, juegos 1); JSON corrupto arranca a 0 sin errores.
- Index (Mireia): retos 2→3, estrellas 3→4, lectura +1 oro, `byGame.words` 1.
- Naruto (guest, nivel 1): 10/10 → oro, retos 7→8, `mates_naruto_1` 1, estrellas 11→12, resto intacto.
- Penalti (guest, nivel 1): 10/10 → oro, retos 7→8, `mates_penalti_1` 1, estrellas 11→12; «¡Partido perfecto!».
- Penalti (Mireia): guardado real con retos 2→3, mates +1 oro y estrellas 4.
- Regresión fase 1: `qa/progress-fase1-test.html` → `RESULT: TODO OK` (118 líneas, 0 fallos).
- 0 errores de consola y una sola carga de `progress-shared.js` en las 3 páginas.
- Producción: index (perfil temporal) y Penalti (guest) guardan con el módulo; Naruto (guest, nivel 1) 10/10 → estrellas 11→12 y `mates_naruto_1` 1; 0 errores. Los datos de prueba de guest se retiraron al terminar.
- Informe: `qa/progreso-fase2-2026-11-04.md`.

### Copia de seguridad

- Originales en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-03_fase2-progreso\peques\`, con SHA-256 idéntico.

### Publicación

- Publicado en `origin/main` el 04/11/2026 (`ffd86ac`) y verificado en GitHub Pages el mismo día.

---

## Actualización 04/11/2026 — Sustitución de indexOK por copia fechada

### Revisión de `indexOK.html`

- Era una copia del 21/10/2026 (28.071 bytes), anterior a los perfiles, el mapa, Naruto, la copia de seguridad, el i18n y la fase 2 del progreso.
- Comparado con el `index.html` actual (66.123 bytes): todos sus `id`, funciones, `data-game`, enlaces y textos visibles existen ya en el index nuevo; la única diferencia de almacenamiento es la clave antigua `mundoAprendizajeProgressV1`, que ya no se usa.
- No aporta ninguna página, juego, texto ni enlace que no esté en la versión actual.

### Cambios

- Nuevo `peques/Index-ok-04.11.26.html`: copia byte a byte del `index.html` actual (SHA-256 `8737A26F5346AFF1F3E5429008A9D81DFF47F241AF6ED0640289E96D1DE295D0`).
- `peques/indexOK.html` retirado del repo. Copia en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-04_index-ok\peques\` (SHA-256 `52E2A7A3727CF85CDC324533B462B398D6A835B1E23C1D555E86D44936AEFD8A`).
- Copia de la nueva backup también en esa carpeta de Descargas.

### Pruebas

- SHA-256 idéntico entre `index.html` y `Index-ok-04.11.26.html`; idéntico entre el `indexOK.html` original y su copia de seguridad.
- `Index-ok-04.11.26.html` carga en local con el mismo título, `MiProgreso` y sin errores de consola.
- `halloween-libro-original.html` se revisó y retiró el 04/11/2026 (ver última sección).

### Publicación

- Publicado en `origin/main` el 04/11/2026 (`d7d9044`) y verificado en GitHub Pages: la copia responde 200 y `indexOK.html` devuelve 404.

---

## Actualización 04/11/2026 — Retirada de halloween-libro-original.html

### Revisión

- `halloween-libro-original.html` (1.309 bytes, 30/10/2026) solo mostraba un botón y redirigía a los 1,2 s al PDF de Free Kids Books; no contenía el cuento ni ilustraciones propias.
- El área de Halloween (`evento-especial.html`) enlaza la tarjeta «My First Halloween» directamente al PDF y mantiene el crédito «by Rayane Meghriche (author)».
- No hay ningún enlace interno a `halloween-libro-original.html`; solo aparecía en la documentación.

### Cambios

- Retirado `peques/halloween-libro-original.html`.
- Copia en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-04_halloween-libro-original\peques\` (SHA-256 `FEDBE00A58023C3588F62990A7156067633D27C7A80F49A39C960207050A4C80`).
- No se toca `evento-especial.html` ni el enlace al PDF.

### Pruebas

- `evento-especial.html?profile=guest`: la tarjeta My First Halloween conserva autor, portada y enlace directo al PDF; imagen 200; 0 errores de consola.
- `halloween-libro-original.html` devuelve 404 en local tras retirarlo.
- Producción: la página antigua devuelve 404; la tarjeta conserva «by Rayane Meghriche (author)», la portada 537×528 y el enlace al PDF; 0 errores de consola.
- `halloween-libro.html` y `halloween-libro2.html` se revisaron y retiraron el 04/11/2026 (ver última sección).

### Publicación

- Publicado en `origin/main` el 04/11/2026 (`2fb505f`) y verificado en GitHub Pages.

---

## Actualización 04/11/2026 — Retirada de los lectores duplicados de Halloween

### Revisión

- `halloween-libro.html` (5.078 bytes) era un lector propio de «Once Upon a Halloween» con 11 páginas e imágenes en `imagenes/halloween-book/` (10,68 MB). No tenía enlaces internos.
- `halloween-libro2.html` (5.165 bytes) era un lector propio de «My First Halloween» con portada y emojis. Tampoco tenía enlaces internos.
- El área de Halloween ya ofrece ambos cuentos mediante tarjetas que abren los PDF oficiales de Free Kids Books. Comprobado con los perfiles Mireia y Sofía en local: ambas tarjetas cargan portada y enlace, y los PDF responden 200.
- Los dos lectores eran alternativas duplicadas que quedaron fuera del flujo al enlazar las tarjetas directamente a los PDF.

### Cambios

- Retirados `peques/halloween-libro.html` y `peques/halloween-libro2.html`.
- Retiradas sus imágenes exclusivas: `peques/imagenes/halloween-book/` (22 JPG) y `peques/imagenes/halloween-libro2/cover.jpg`.
- Total: 25 archivos y 10.728.588 bytes.
- Copia completa en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-04_halloween-libros-duplicados\peques\`, con `SHA256.txt`; 25/25 hashes idénticos.
- No se toca `evento-especial.html` ni los enlaces a los PDF.

### Pruebas

- Local, perfiles Mireia y Sofía: Halloween activo, tarjetas «My First Halloween» y «Once Upon a Halloween» con portada cargada (537×528 y 426×531), enlace directo al PDF y 0 errores de consola.
- PDF oficiales: 200, `application/pdf`.
- `halloween-libro.html` y `halloween-libro2.html` devuelven 404 en local tras retirarlos.
- No quedan referencias a los lectores ni a sus carpetas de imágenes.
- Producción: las dos páginas y las dos carpetas de imágenes devuelven 404; `evento-especial.html?profile=guest` mantiene Halloween activo, las dos tarjetas con portada cargada (537×528 y 426×531), autor, enlace directo a los PDF y 0 errores de consola.
- `evento-especial.html?profile=mireia` y `?profile=sofia` responden 200 y conservan las tarjetas y el enlace al PDF; sin sesión, `auth-guard.js` redirige al index como en el resto del sitio.

### Publicación

- Publicado en `origin/main` el 04/11/2026 (`ad1ba37`) y verificado en GitHub Pages.

---

## Actualización 05/11/2026 — Fondo animado en la página de entrada

### Cambios

- Copiado `page1BgGif.mp4` a `peques/imagenes/fpbg.mp4`. El archivo original es un MP4 de 480×320, 12,5 fps y 9,6 s (120 fotogramas).
- El original se guarda en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-05_fondo-animado\peques\imagenes\fpbg_original_480x320.mp4` (SHA-256 `4DAE4005...`).
- Se sustituye la versión de 480×320 por una reescalada a 1440×960 con Lanczos y un enfoque suave (`unsharp`), CRF 22, sin audio: 3.469.917 bytes. No se usa IA de reescalado porque probó a deformar objetos (tijeras y pompón).
- `peques/index.html`: `<video class="bg-video">` fijo a pantalla completa, silenciado, en bucle y con `object-fit:cover`, detrás del contenido. Un script fija `playbackRate` a 0,65 para ralentizar el movimiento; el bucle pasa de 9,6 s a unos 14,8 s.
- La imagen `imagenes/fpbg.png` (en realidad AVIF, 870×580) y el color `#f6cbd9` del `body` siguen como respaldo estático si el vídeo no carga.
- Con `prefers-reduced-motion: reduce`, el vídeo se oculta y queda el fondo estático.
- No se modifica `Index-ok-04.11.26.html` (copia fechada).

### Pruebas

- Local: el vídeo responde 200 (`video/mp4`, 3.469.917 bytes), carga con `readyState` 4, se reproduce solo, está silenciado, `playbackRate` 0,65 y `loop` activo; 0 errores de consola.
- Escritorio (985×700): el vídeo cubre el área visible con `object-fit:cover`; las tarjetas de perfil y el selector de idioma siguen legibles.
- Móvil simulado en iframe de 390×844: fondo a pantalla completa, sin desbordamiento horizontal, tarjetas en dos columnas y selector visibles; 0 errores de consola.
- `prefers-reduced-motion: reduce`: `.bg-video` oculto y fondo estático `fpbg.png` visible.
- Respaldo: `imagenes/fpbg.png` sigue respondiendo 200.
- Limitación conocida: el vídeo original tiene 480×320 y 12,5 fps; al ampliarlo a pantalla completa pierde nitidez y el movimiento es a saltos. El reescalado y la ralentización mejoran la percepción, pero no recuperan detalle que no existe en el archivo. La imagen estática `fpbg.png` (870×580) es más nítida que cualquier versión del vídeo.

### Publicación

- Primera versión publicada en `origin/main` el 05/11/2026 (`1d43e95`).
- Mejora de nitidez y velocidad publicada en `origin/main` el 05/11/2026 (`9517629`) y verificada en GitHub Pages: `imagenes/fpbg.mp4` responde 200 `video/mp4` (3.469.917 bytes), el vídeo es 1440×960, se reproduce a `playbackRate` 0,65, en bucle, cubre el viewport y las imágenes de perfil cargan sin errores de consola.

---

## Actualización 05/11/2026 — Limpieza de archivos antiguos (fase 1)

### Revisión

- Auditoría completa de 122 archivos versionados y 21 páginas HTML.
- 0 duplicados exactos por SHA-256.
- 2 páginas sin referencias reales: `Index-ok-04.11.26.html` (copia fechada del index anterior) y `preview-mapa-mireia.html` (redirección antigua).
- 4 assets sin uso: `images/mireia-avatar.jpeg`, `imagenes/fondomundomireia.webp`, `audios/cr7123hm.mp3` e `imagenes/gaara-8bit.png`.
- `LEEME.txt` y `mi_mundo_aprendizaje.zip` eran materiales de la primera versión.
- Las imágenes `imagenes/addams/*` se conservan: se cargan dinámicamente desde `halloween-familia-addams.html`.

### Cambios

- Retirados 8 archivos (1.535.658 bytes):
  - `peques/Index-ok-04.11.26.html`
  - `peques/preview-mapa-mireia.html`
  - `peques/LEEME.txt`
  - `mi_mundo_aprendizaje.zip`
  - `peques/images/mireia-avatar.jpeg`
  - `peques/imagenes/fondomundomireia.webp`
  - `peques/audios/cr7123hm.mp3`
  - `peques/imagenes/gaara-8bit.png`
- Copia completa en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-05_limpieza\` con `SHA256.txt`; 8/8 hashes idénticos.
- No se modifica ninguna página activa ni el fondo animado.

### Pruebas

- Local: `index.html`, `mundo-mireia.html`, `areas-test.html`, el mapa WebP y `fpbg.mp4` responden 200.
- Local: las 8 rutas retiradas responden 404.
- `tools/audit-refs.ps1`: no quedan páginas huérfanas (solo los verificadores de Google).
- `tools/audit-assets.ps1`: no quedan assets con 0 referencias salvo los dinámicos de Addams.
- 0 enlaces internos rotos.

### Publicación

- Publicado en `origin/main` el 05/11/2026: `30c175a` (retirada) y `2ca2ce7` (documentación).
- Verificado en GitHub Pages: las 8 rutas retiradas devuelven 404 y las páginas activas siguen en 200.

---

## Actualización 05/11/2026 — Mapa de respaldo optimizado

### Cambios

- `peques/fondomundomireia-limpia.png` (3.927,4 KB) sustituido como fallback por `peques/fondomundomireia-fallback.jpg` (574.016 bytes, 1280×1024, JPEG calidad 88).
- Ahorro: 3.447.649 bytes (≈3,3 MB).
- Copia del PNG original en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-05_mapa-fallback\` con `SHA256.txt`.
- `peques/mundo-mireia.html`: el `<img>` del mapa apunta a `fondomundomireia-fallback.jpg`.
- Se mantienen las variantes WebP de 640, 960 y 1280; el JPEG solo se usa como fallback en navegadores sin WebP.

### Pruebas

- Local: `mundo-mireia.html` responde 200; el navegador carga `imagenes/fondomundomireia-960.webp` (720×576 CSS) y el JPEG de respaldo carga a 1280×1024.
- Local: el PNG antiguo responde 404.
- 0 errores de consola.
- La imagen JPEG se revisó visualmente y conserva el detalle del mapa.

### Publicación

- Publicado en `origin/main` el 05/11/2026 (`4f0e891`).
- Verificado en GitHub Pages: `fondomundomireia-fallback.jpg` responde 200 con 574.016 bytes, el PNG antiguo devuelve 404 y las variantes WebP siguen en 200.

---

## Actualización 05/11/2026 — Limpieza local de `qa/` y `.git`

### `qa/`

- Copia íntegra previa en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-05_qa-capturas\`: 855 archivos, 189,47 MB, `SHA256.txt` con 854/854 hashes correctos.
- Retirados 575 archivos multimedia (capturas PNG/JPG/WebP/GIF y vídeos/audios, 182,88 MB).
- Conservados informes `*.md`, scripts `*.ps1`, JSON y documentación. `qa/` pasa de 187,66 MB a 6,49 MB (279 archivos).
- `qa/` no se versiona ni se publica.

### `.git/`

- Guardada la lista de 4 refs de agente en `MiMundo_backup_2026-11-05_git_refs.txt`.
- Bundle de seguridad `MiMundo_backup_2026-11-05_refs.bundle` (214,3 MB); `git bundle verify` confirma historia completa.
- Eliminadas las 4 refs `refs/agents/f7de31dd-.../checkpoints/turn/*`.
- `git gc --prune=now`: `.git` pasa de 213,38 MB a 34,87 MB.
- `git fsck --full` sin errores; `main` y `origin/main` en `4f0e891`.

### Estado

- Los cambios de `qa/` y `.git` son locales: no afectan a GitHub Pages ni a VS Code/Copilot.
- Las copias en `Downloads` permiten recuperar capturas o la historia anterior si hiciera falta.

---

## Actualización 05/11/2026 — Abecedario de Capi (perfil Sofia)

### Cambios

- Nueva página `peques/abecedario-capibara.html`: 27 letras (A–Z, incluida Ñ), una palabra y una fotografía por letra.
- Fotografías locales en `peques/imagenes/abecedario/` (500 px de ancho) y créditos en `creditos.json` (autor, licencia y enlace a Wikimedia Commons).
- Voz con `speechSynthesis` en español (`es-ES`, velocidad 0,82). La imagen se cierra sola 2 segundos después de terminar la locución.
- Diálogo con cierre por botón, Escape o toque en el fondo, y botón **Escuchar otra vez**.
- Diseño responsive: 4 columnas de letras en móvil, 9 en escritorio; el diálogo cabe a 390×844 y 360×640.
- Acceso desde `areas-test.html?area=juegos` y desde la página principal de Sofia (`index.html`) como primera actividad; solo para el perfil `sofia` (`profiles:['sofia']`); la propia página redirige a otros perfiles.
- Fondo `peques/imagenes/fondo-supermercado-lidl.jpg`.

### Pruebas

- Las 27 letras cargan su imagen y su palabra; no hay imágenes rotas ni palabras vacías.
- Créditos correctos para las 27 fotografías.
- Sin errores de consola.
- Abrir, cerrar con botón, cerrar con Escape, cerrar tocando el fondo y repetir la voz funcionan.
- En móvil no hay desbordamiento horizontal; el diálogo y el botón de repetir caben en pantalla.
- Publicado en `origin/main` el 05/11/2026 (`2de4e07`) y disponible en producción para el perfil Sofia.

### Observaciones de la revisión

- `capi-mascota.png` es opaca y tiene fondo blanco; sobre el panel crema se ve un recuadro blanco alrededor de la mascota.
- Al abrir el diálogo, el foco no se mueve al botón de cerrar y no hay trampa de foco; con teclado hay que tabular por el resto de la página para alcanzarlo.
- El cierre automático a los 2 segundos puede ser demasiado rápido para una niña de 2 años y medio.
- La voz dice solo el nombre del objeto («abeja»), no la letra («A de abeja»).
- Si el HTML se abre directamente con `file://`, el `fetch` de `creditos.json` puede quedar bloqueado por el navegador y las letras no se activan; conviene usar `tools/serve.ps1` o la web publicada.

### Acceso corregido (05/11/2026)

- El PIN de Sofia no lleva al mapa: deja a Sofia en la página principal (`index.html`). El juego solo estaba en `areas-test.html`, el hub de Juegos del mapa, así que Sofia no lo veía en ningún sitio.
- Añadida una tarjeta **El abecedario de Capi** como primera actividad de `index.html`, con enlace directo a `abecedario-capibara.html?profile=sofia`.
- El botón **Volver a Juegos** del juego vuelve a `index.html`, la página de Sofia, en lugar del hub del mapa.
- Sustituido el emoji 🦫 por 🔤 en las tarjetas: el capibara no se dibuja en todos los Windows y aparecía como un recuadro vacío.
- Traducciones de la tarjeta añadidas a inglés, catalán y alemán.
- Publicado en `origin/main` el 05/11/2026 (`b71b881`).

---

## Actualización 05/11/2026 — Abecedario inglés y acceso desde Lengua Inglés

### Juego y publicación

- `a564339` añade la versión inglesa A–Z sin sustituir el alfabeto español A–Z y Ñ. Cada letra inglesa tiene palabra e imagen local; `creditos.json` contiene 27 atribuciones españolas y `creditos-en.json`, 26 inglesas.
- Se conservan el fondo `imagenes/fondo-supermercado-lidl.jpg` y la mascota `imagenes/abecedario/capi-mascota.png`.
- Sofia mantiene el selector multilingüe. La locución inglesa solicita únicamente voces `en-GB`, espera `voiceschanged` y prioriza Google UK English Female o las voces llamadas Sonia, Libby, Serena o Hazel. No utiliza una voz española como alternativa; si no encuentra voz británica, informa que la palabra puede leerse pero no se pronunciará.
- Los créditos están fuera del popup de las letras, en el panel «Créditos», que se revela al quinto toque/activación consecutiva; interactuar fuera del botón reinicia la cuenta. Las etiquetas y el control son accesibles en español e inglés.
- `a564339` está publicado en GitHub Pages y el despliegue fue verificado. En el entorno local no hay voz `en-GB` instalada; queda pendiente instalarla y probar audio. No cambiar el comportamiento estricto ni añadir fallback español.

### Acceso desde Lengua Inglés

- `peques/idiomas.html` muestra como primera tarjeta el abecedario con badge **NEW** solo cuando se visita Inglés (`lang=en`) con perfil `mireia` o `guest`. El enlace incluye `profile` y `uiLang=en`.
- `peques/abecedario-capibara.html` acepta esos perfiles únicamente con `uiLang=en`; el acceso directo con otro idioma/perfil se redirige al hub de Juegos.
- Sofia conserva su tarjeta de acceso multilingüe desde Juegos y el regreso al origen apropiado.
- QA local pasó para Mireia y Guest: tarjeta visible en Lengua Inglés, juego abierto en inglés y acceso no permitido fuera de esa condición.
- Publicado en `12cb0fd` y verificado en GitHub Pages para Guest; la misma tarjeta aparece para Mireia. El juego abre en inglés y sigue restringido a esa condición.

---

## Actualización 05/11/2026 — Portada ilustrada para el abecedario de Capi

- Creada la ilustración original `peques/imagenes/abecedario/capi-reading-cover.svg`: una capibara pequeña sentada leyendo en una biblioteca acogedora. No se reutiliza ni altera la imagen de stock con marca de agua compartida durante la conversación.
- La tarjeta de Capi en la página principal de Sofia y las tarjetas en inglés de Mireia y Guest usan ahora la misma portada, con título y descripción discretos sobre una banda inferior, siguiendo el tratamiento visual de «Cuentos Julia D.».
- Se mantiene el distintivo **NEW**, la primera posición, los enlaces y las restricciones por perfil e idioma.
- Verificado localmente en inglés para Guest: la página y el SVG responden correctamente, la imagen carga con dimensiones 800×500 y la tarjeta conserva el enlace a `abecedario-capibara.html?profile=guest&uiLang=en`. La tarjeta de Sofia se verificó en el mismo sitio con su acceso original.
- Cambios publicados en GitHub Pages el 05/11/2026 en `3d807b3`; ejecución Pages `42037107770` completada con éxito.
- Copia completa del proyecto (sin metadatos de `.git`) en `C:\Users\Usuario\Downloads\ZZ - Mi_Mundo Back ups\MiMundo_backup_2026-11-05_portada-capi`, con manifiesto SHA-256.

---

## Actualización 05/11/2026 — Portada Naruto con atribución en Mi Mates

- La tarjeta del reto Naruto usa `peques/imagenes/naruto-vectorstock-tamtv.png` para los perfiles `mireia` y `guest`; otros perfiles conservan su tarjeta original.
- La imagen fue proporcionada por el usuario junto con los términos de la licencia gratuita de VectorStock. La tarjeta muestra el título «Naruto anime character» y la atribución «Vector image by VectorStock / TamTV», enlazados a la ficha de la imagen: `https://www.vectorstock.com/royalty-free-vector/naruto-anime-character-vector-49710225`.
- El crédito se mantiene visible en una franja blanca inferior, con tamaño reducido y tono gris discreto; el enlace al juego y el enlace de atribución funcionan por separado.
- QA local para Mireia y Guest: imagen cargada, tarjeta cuadrada, enlace al juego mantiene el perfil y enlace de crédito abre la ficha indicada. Sin errores en `mi-mates.html`.
- Código publicado en `b74aa5b`; ejecución Pages `42042737919` completada con éxito. Imagen y páginas de Mireia/Guest responden 200 en producción, y se verificó la carga de la imagen y la atribución.

---

## Actualización 06/11/2026 — Capi se va de aventura

### Juego y datos

- Nueva página `peques/capibara-se-va-de-aventura.html` con lógica en `peques/capibara-se-va-de-aventura.js` y datos en `peques/capibara-vocabulario.json`.
- 11 lugares (Supermercado, Escuela, Médico/Hospital, Playa, Montaña, Camping, Aeropuerto, Centro comercial, Parque de atracciones, Taller y Bernabéu), con 20 palabras cada uno: 220 tarjetas en total.
- Cada palabra tiene foto local, término en español e inglés y crédito CC completo (autor, licencia y archivo de Wikimedia Commons). Las 220 fotos y los créditos se validaron con `qa/check-adventure.ps1`: 0 problemas y 0 avisos. Los créditos no se muestran en cada tarjeta: desde `88655b3` se agrupan al final del juego, en un panel discreto que se abre con cinco toques seguidos en «Créditos».
- El juego tiene dos fases por lugar: mirar y leer las 20 fotos y, después, unir cada foto con su palabra en un quiz de 20 preguntas. Guarda rondas y estrellas en el progreso compartido (`capibara_aventura`, área `juegos`).
- Texto de bienvenida (`8e91cfb`): «Capi, la capibara, se va de viaje a vivir la aventura de aprender nuevas palabras. ¿Le quieres acompañar a aprender? ¿Adónde quieres ir con Capi primero…?», con versión inglesa equivalente.
- Selector español/inglés que actualiza título, textos, tarjetas, quiz y pantalla final; la preferencia se guarda por perfil.
- La portada animada `capi-aventurera.gif` (401,7 KB, 8 fotogramas) tiene respaldo estático `capi-aventurera-poster.png` (480×320) para `prefers-reduced-motion`.
- Los scripts `tools/build-capibara-vocabulary.ps1` y `tools/build-capi-gif.ps1` generan los datos, las fotos, el GIF y el póster.

### Integración y orden

- Título definitivo: «Capi se va de aventura»; inglés «Capi Goes on an Adventure»; catalán «La Capi se'n va d'aventura»; alemán «Capi geht auf Abenteuer».
- `peques/index.html`: tarjeta de Sofia con badge **NEW**, después del abecedario.
- `peques/areas-test.html`: tarjeta primera en Juegos, antes del abecedario, con paso de `uiLang` que prioriza el idioma de la página y, si no viene, la preferencia guardada.
- `peques/idiomas.html`: tarjeta English-only primera en Lengua Inglés, con GIF, póster y atribución.
- `peques/ui-language.js`: traducciones del título para EN/CA/DE.
- La vuelta a Juegos usa `index.html?profile=sofia` y un flag de sesión para abrir directamente el inicio de Sofia.
- El panel de créditos del juego lista las 221 atribuciones agrupadas por lugar (220 palabras y una imagen adicional), con enlaces a licencia y archivo original. Se cierra al volver a tocar «Créditos».

### Pruebas

- Local: los 11 lugares cargan; en Supermercado se recorrieron las 20 tarjetas y se completó el quiz 20/20 con progreso guardado y consola limpia.
- Cambio ES/EN comprobado en títulos, textos, tarjetas, quiz y pantalla final.
- Móvil: 390×844 en español y 360×640 en inglés, sin desbordamiento horizontal ni respuestas recortadas.
- Movimiento reducido: Chrome selecciona y carga `capi-aventurera-poster.png`.
- Enlaces de vuelta y tarjetas de Sofia, Juegos e Idiomas verificados en local, sin errores de consola.
- Créditos: las tarjetas de aprendizaje y quiz ya no muestran atribuciones. En 390×844 y 360×640 el botón mide 44 px de alto, el panel no desborda horizontalmente y contiene las 221 entradas; también se abre con cinco pulsaciones de Enter y se actualiza al cambiar ES/EN.

### Publicación

- Código publicado en `c6a9ae4`.
- Verificado en GitHub Pages: página del juego, JSON, GIF, póster, tarjetas y enlaces responden correctamente.
- `6295cc1` corrige el enlace de la tarjeta de Juegos: antes podía abrir el juego en español aunque la página estuviera en inglés; ahora `uiLang` de la página tiene prioridad y, si falta, se usa la preferencia guardada.
- `88655b3` retira los créditos de las tarjetas y los agrupa en el panel discreto del final, accesible con cinco toques en «Créditos».
- `8e91cfb` actualiza el texto de bienvenida en español e inglés; comprobado en 390×844 y 360×640 sin desbordamiento.

---

## Actualización 07/11/2026 — Audio en inglés británico y español para el abecedario y la aventura

### Decisión

- El navegador de pruebas solo exponía voces españolas y el abecedario mostraba el aviso de que no había voz `en-GB`. Para no depender de las voces instaladas en cada dispositivo, el audio se genera una vez y se guarda en el propio sitio como MP3.
- Voces de Windows utilizadas: **Microsoft Hazel** (`en-GB`) y **Microsoft Helena** (`es-ES`). No se usa ttsmp3/Amy: requiere captcha y no aporta ventaja frente a las voces locales.
- No se instalan voces nuevas ni se piden permisos: Hazel y Helena ya estaban disponibles en el sistema.

### Archivos generados

- **493 MP3** (≈4,8 MB), todos válidos y servidos con HTTP 200:
  - `peques/audios/abecedario/en/`: 26 clips, uno por letra.
  - `peques/audios/abecedario/es/`: 27 clips; la Ñ se guarda como `N-tilde.mp3`.
  - `peques/audios/capibara-vocabulario/en/`: 220 palabras.
  - `peques/audios/capibara-vocabulario/es/`: 220 palabras.
- El nombre de cada clip de vocabulario se deriva de la base del campo `image`, que es única para las 220 palabras.
- El abecedario usa SSML para decir letra y palabra («A. Apple.», «Letra A. Abeja.»). Si el SSML fallara, el generador recurre a texto plano («Letter A. Apple.»).

### Generación reproducible

- Script local `qa/generate-audio.ps1`, no versionado por la regla de no publicar `qa/`.
- Usa `SpeechSynthesizer` y `MediaTranscoder` de WinRT para producir MP3 a partir de WAV, con `SynthesizeSsmlToStreamAsync` o `SynthesizeTextToStreamAsync`.
- Debe ejecutarse con PowerShell 5.1 y conservar el BOM UTF-8; sin BOM, la letra Ñ rompe el parser.
- Uso: `powershell -NoProfile -ExecutionPolicy Bypass -File qa\generate-audio.ps1`; `-Test` genera una muestra de 10 archivos y `-Force` regenera los existentes.
- Resultado de la ejecución completa: **483 generados, 10 omitidos (muestra previa), 0 errores, 218,7 s**. Log en `qa/audio-generation.log`.

### Abecedario

- Añadido `<audio id="voiceAudio">` y `playItemAudio(item)`; `speakWithSynthesis` queda solo como respaldo.
- `audioLetter` traduce la Ñ a `N-tilde`; `currentWordLanguage` elige `en` o `es` según la interfaz.
- Mensajes de estado localizados en ES/EN/CA/DE (`speechMessages`): reproduciendo, terminado, error.
- Al terminar el MP3 se muestra el aviso de cierre y la imagen se cierra 2 s después. «Escuchar otra vez» reinicia el mismo clip. Al cerrar el diálogo se detiene el audio.
- Eliminado el mensaje que decía que no había voz británica.
- Los botones de cerrar y repetir se ajustan a 44 px de alto para uso táctil.

### Aventura

- Añadido `<audio id="wordAudio">`, `audioPath(item)`, `playWordAudio(item)` y `stopWordAudio()`.
- `renderLearningCard` reproduce la palabra automáticamente al abrir cada tarjeta; `checkAnswer` la repite al acertar.
- Cada ficha muestra un botón **🔊 Escuchar/Listen** con `aria-label` que incluye la palabra.
- El audio se detiene al cambiar de tarjeta, de idioma, de pantalla o al empezar el quiz.
- Si el MP3 no existe o falla, `speakWordFallback` usa `speechSynthesis` con `en-GB`/`es-ES`.
- El panel de créditos y sus 221 atribuciones siguen intactos.

### Pruebas

- Abecedario español: Ñ reproduce `audios/abecedario/es/N-tilde.mp3` (2,232 s), muestra «Ñ de / Ñu», estado «Reproduciendo…», cierra la imagen tras terminar y «Escuchar otra vez» reinicia el clip.
- Abecedario inglés: A reproduce `audios/abecedario/en/A.mp3` (2,268 s), estado «Playing…», cierre automático y consola limpia. W (2,988 s) también verificado.
- Aventura en inglés: «apple» reproduce `en/supermercado-01.mp3`; «milk» reproduce `en/supermercado-02.mp3` al pasar de tarjeta; el botón «Listen» reinicia el clip; al cambiar a español reproduce `es/supermercado-02.mp3` y el botón pasa a «Escuchar».
- Aventura en español: quiz de Supermercado, respuesta correcta «huevos» reproduce `es/supermercado-04.mp3`, feedback «¡Muy bien! 🌟» y botón de siguiente visible.
- Móvil 390×844 y 360×640: abecedario y aventura sin desbordamiento horizontal; botones de escuchar de 133×44 y 112×44; diálogo del abecedario dentro de la pantalla; botones de cerrar/repetir de 44 px.
- Auditoría HTTP: 493/493 MP3 responden 200, con más de 2 KB y cabecera MP3 válida. Sin errores de consola en las pruebas.
- La comprobación móvil existente de la aventura mantiene 11 lugares, imágenes correctas, quiz sin respuestas recortadas y 221 créditos.

### Publicación

- Código y 493 MP3 publicados en `b2857d5` (496 archivos); GitHub Pages ejecución `42413418398` terminó con éxito.
- Documentación y herramientas publicadas en `4e1c3c7` y `d6e36d3`. El despliegue de `4e1c3c7` falló por un timeout de GitHub Pages; el de `d6e36d3` (ejecución `42414933887`) terminó con éxito y el sitio quedó actualizado.
- Producción verificada:
  - Los MP3 de abecedario (EN/ES) y vocabulario (EN/ES) responden 200 con `Content-Type: audio/mp3`.
  - Abecedario inglés (`profile=guest&uiLang=en`): A reproduce `audios/abecedario/en/A.mp3` (2,268 s) y muestra «Playing…», con consola limpia.
  - Aventura inglesa: «apple» reproduce `audios/capibara-vocabulario/en/supermercado-01.mp3` y el botón muestra «🔊 Listen».
  - Aventura española: «manzana» reproduce `es/supermercado-01.mp3`; en el quiz, «arroz» reproduce `es/supermercado-06.mp3` con feedback «¡Muy bien! 🌟» y consola limpia.
- El abecedario español en producción exige sesión de Sofia y redirige a `index.html` sin login; se comprobó en local con el mismo código y en producción la parte inglesa, accesible como invitado.

## Actualización 08/11/2026 - El Rincón del JA-ja! HA-ha! y «Guardar chiste»

### Alcance

- El rincón se integra en `peques/index.html`, dentro de `#profileChooser`; no aparece dentro de los perfiles.
- Nombre oficial: **«El Rincón del JA-ja! HA-ha!»**.
- Se conserva el GIF original `imagenes/payaso-rincon.gif` (270×270, 87 fotogramas) sin modificarlo.

### Datos, mazo e imágenes

- `chistes.json`: 140 chistes en `es`, `en`, `ca` y `de`, en el mismo orden en los cuatro idiomas.
- `chistes-imagenes.json`: mapa 1-based de índice → imagen; 140 entradas y 21 imágenes únicas de `imagenes/abecedario/`.
- La ilustración depende solo del índice del chiste, nunca del idioma: cambiar ES→EN→CA→DE conserva chiste e imagen.
- Mazo aleatorio de los 140 índices, sin repeticiones dentro de un ciclo. Al empezar otro ciclo se evita que el primer chiste sea el último del ciclo anterior.
- El índice actual y el mazo se guardan en `mundoAprendizajeJokesV1`, por lo que se conservan al recargar.
- Orden de respaldo: `./chistes.json` → caché en `mundoAprendizajeJokesCacheV1` → JSON remoto de GitHub → 6 chistes internos en español como último recurso.
- Imagen de respaldo: si falla la imagen del índice se usa `imagenes/abecedario/capi-mascota.png`; si también falla, se oculta sin romper la página.

### Interfaz

- Textos y etiquetas accesibles traducidos en ES/EN/CA/DE.
- Se mantienen «🔊 Escuchar chiste» y «😄 Otro chiste». «🔁 Repetir chiste» se elimina del HTML, del JavaScript y de los diccionarios.
- La ilustración lleva `alt` por idioma, dimensiones declaradas y `decoding="async"`.

### Guardar chiste

- «💾 Guardar chiste» abre un selector inline, sin modal ni botones de texto.
- Tres círculos iguales de 66×66 px en horizontal, con `object-fit: cover`, avatares reales (`mireia-320.webp`, `sofia-320.webp`, `guest.svg`) y el nombre debajo.
- Cierre con ✕, Escape o volviendo a pulsar el botón; `aria-controls` y `aria-expanded` se mantienen sincronizados.
- Colecciones independientes en localStorage:
  - `mundoAprendizajeJokeCollectionV1_mireia`
  - `mundoAprendizajeJokeCollectionV1_sofia`
  - `mundoAprendizajeJokeCollectionV1_guest`
- Cada entrada guarda `{index, lang, text, savedAt}`. Los duplicados se detectan por índice, también al cambiar de idioma.
- Confirmación breve y traducida para guardado, duplicado y error, con `role="status"` y `aria-live="polite"`.

### Pruebas

- Mazo: 140 índices y 140 textos únicos por ciclo; los 140 índices aparecen una sola vez; el ciclo siguiente no repite el último chiste.
- Idiomas: con el chiste 108 se mantienen el índice y `d-dado.jpg` en ES, EN, CA y DE; títulos, botones, selector y confirmaciones traducidos.
- Guardado: una entrada por perfil, duplicado bloqueado sin aumentar la colección y persistencia tras recargar.
- Cierre sin guardar: ✕, Escape y alternancia del botón.
- Diseño: 390×844 (panel 322×195 px), 320×760 (274×195 px) y 1280×900 (520×176 px); círculos de 66×66 px, nombres debajo y sin desbordamiento horizontal.
- Consola sin errores propios; solo el 404 preexistente de `favicon.ico`.

### Publicación

- Código y GIF publicados en `331077c` («Completa El Rincón del JA-ja! HA-ha!»), dos archivos: `peques/index.html` y `peques/imagenes/payaso-rincon.gif`.
- GitHub Pages, ejecución `42524656141`: terminó con éxito.
- Producción verificada:
  - `index.html` idéntico al local salvo por los finales de línea CRLF/LF.
  - «Guardar chiste» presente y «Repetir chiste» ausente.
  - 140 chistes por idioma y 140 entradas en el mapa de imágenes.
  - 25/25 recursos del rincón con HTTP 200: 21 imágenes del mapa, el GIF, los tres avatares y la imagen de respaldo.
  - GIF con el mismo SHA-256 que el local, 270×270 y 87 fotogramas.
  - `tools/check-prod.ps1`: 12/12 comprobaciones correctas.
- Documentación actualizada en `ESTADO-PROYECTO.md` y en este archivo.

---

## Actualización 10/11/2026 — Música del Penalti y versión autónoma para compartir

### Música de fondo y silencio por perfil

- `peques/penalti-matematico.html` carga `audios/himno-real-madrid.mp3` (862.462 B, SHA-256 `3FB5A70A…EF1FE`), copia byte a byte del MP3 aportado por el usuario.
- La música arranca al pulsar un nivel (`startGame`), dentro del gesto de usuario; `loop = false` y volumen `0.4`. No se reinicia en cada tiro; al terminar la partida sigue hasta agotarse.
- «Jugar otra vez» vuelve a empezar desde el principio. `showSetup()` pausa, reinicia `currentTime = 0` y oculta el botón.
- Botón «🔊/🔇 Música» en `.back-row`: visible solo en partida y resultado, 117×44 px en escritorio y 107×44 px a 390 px, con `aria-pressed`, `aria-label` y `title` sincronizados.
- El botón cambia solo `musicAudio.muted`; `siuuuu`, `haha`, `wrong` y `victory` siguen sin silenciar. Estado por perfil en `mundoAprendizajePenaltiMusicMutedV1_<perfil>`.
- Se retiró la intro automática de `hala-madrid.mp3` (`introAudio`, `scheduleIntroAudio`, etc.); el archivo antiguo se conserva en disco.

### Versión autónoma `penalti-cr7.html`

- Un único archivo en la raíz, 1.586.259 B, SHA-256 `BB153024…049E2F`, sin dependencias del sitio.
- Incrusta como data URI el avatar PNG, los cuatro sprites SVG y los cinco MP3 (himno, siuuuu, haha, wrong, victory). Solo `og:image`/`twitter:image` apuntan a una URL absoluta de Pages; el juego no la necesita.
- Sin `auth-guard.js`, `progress-shared.js`, `ui-language.js`, `profileId`, enlace «Volver a Mi Mates», selector de idioma, estrellas, medallas ni progreso. El resultado muestra título según aciertos, «Has marcado X de 10 penaltis», modo/nivel y los botones «Jugar otra vez» / «Cambiar nivel».
- El mute usa la clave global `mundoAprendizajePenaltiMusicMutedV1`; es la única preferencia que persiste.
- Metaetiquetas `viewport`, `theme-color`, Open Graph y favicon inline para compartir el enlace.
- Enlace público: `https://msm-srm.github.io/Aprender-es-divertido-/penalti-cr7.html`. Copia para enviar: `C:\Users\Usuario\Downloads\Penalti-CR7.html` (mismo tamaño y SHA-256).

### Pruebas

- Main game local: música reproduce tras elegir nivel, `loop=false`, no se reinicia tras un tiro; mute activa `musicAudio.muted` con SFX intactos; persistencia por perfil; `showSetup()` deja `currentTime=0` y botón oculto; 1280 y 390 px sin errores.
- Standalone local (HTTP y `file://`): sin peticiones externas, assets desde data URI, audio `readyState=4`, 1280×800 y 390×844 sin desbordamiento; música, mute y SFX correctos; títulos con 7/8/10 aciertos («¡Buen partido!», «¡Gran partido!», «¡Partido perfecto!») y victoria solo con 10/10; sin claves de progreso nuevas.
- Limpieza final: retirada la nota de bronce/plata/oro y la lógica de medallas del resultado autónomo.
- Producción: `penalti-cr7.html` 200, 1.586.259 B y SHA-256 idéntico al local; `penalti-matematico.html?profile=guest` 200 con música y mute operativos; `himno-real-madrid.mp3` 200 `audio/mp3`; sin errores de consola.
- Capturas y JSON en `qa/tmp-penalti-standalone/` (no versionado).

### Publicación

- Commit `05bdd88` («Anade musica al Penalti y una version autonoma para compartir»), push a `main`: `peques/penalti-matematico.html`, `peques/audios/himno-real-madrid.mp3` y `penalti-cr7.html`.
- GitHub Pages sirvió el archivo autónomo con el mismo SHA-256 que el local.
- Documentación actualizada en `ESTADO-PROYECTO.md`, `README.md`, `.github/copilot-instructions.md` y este archivo.

---

## Actualización 11/11/2026 — Audio de entrada de CR7 y carátula del Penalti

### Audio de entrada

- `peques/audios/cr9123hm.mp3`: 399.194 B, 24,875918 s, SHA-256 `DD8E084331735762F9F89F2F48EC4E5DC94F98CCB4FFE9A8E73F5085B4197896`; sustituye al antiguo `cr7123hm.mp3` como intro de CR7.
- `peques/penalti-matematico.html` carga la intro con `createAudio(..., 0.9)` y `loop = false`. Suena al entrar en la pantalla principal (espera de 400 ms para no competir con los recursos), al recargar la página y al volver desde una partida o el resultado mediante `showSetup() → scheduleCr7Intro()`.
- `cr7IntroActive`, `cr7IntroPlayed`, `musicPending` y `cr7IntroTimer` evitan duplicados y solapamientos. Si el navegador bloquea el autoplay, se arma un reintento de un solo uso con el primer `pointerdown`, `touchstart` o `keydown`.
- La música de fondo no arranca hasta que termina la intro (`startMusicWhenIntroDone()`). El botón «Música» solo cambia `musicAudio.muted`: la intro y los efectos (`siuuuu`, `haha`, `wrong`, `victory`) siguen sonando.
- La versión autónoma `penalti-cr7.html` incrusta la intro como `AUDIO_CR7` (data URI) y aplica la misma lógica, con la clave global `mundoAprendizajePenaltiMusicMutedV1`.

### Carátula y avatar

- `peques/imagenes/penalti-cr7-portada.webp`: 810×1024, 113.808 B, SHA-256 `6E0C3F972A8C1FC89FC1B3827A91B2C2699AF5CDBB8B4295F25558263E2ADD55`. Se usa solo como carátula: tarjeta de Penalti en `peques/mi-mates.html` y `og:image`/`twitter:image` de `penalti-cr7.html`.
- Tarjeta: `aspect-ratio: 1 / 1.15` (335 px de alto frente a 292 px de Naruto en escritorio), fondo desenfocado con la misma imagen, `object-fit: contain` y banda blanca inferior de 40 px con `white-space: nowrap`.
- Probada en es, ca, de y en: títulos en una línea, banda de 40 px y cuerpo completo visible; 292×335 px en escritorio.
- Las pantallas de inicio conservan el avatar pixel-art original: `imagenes/ronaldo-avatar-8bit.png` en `peques/penalti-matematico.html` y el PNG incrustado en `penalti-cr7.html`. La ilustración nueva no se usa dentro del juego.

### Pruebas

- Intro: duración 24,875918 s; suena al cargar, al recargar, al volver al menú y al cambiar de nivel; no se solapa con la música; el mute de la música no la silencia; sin errores de consola.
- Música: sigue empezando al elegir nivel, sin bucle, con reinicio en «Jugar otra vez» y parada al volver al menú.
- Autónomo: funciona por HTTP y `file://`, sin peticiones externas; intro, música, mute y SFX correctos; 1280×800 y 390×844 sin desbordamiento.
- Producción: `penalti-cr7.html` 200, 2.124.259 B y SHA-256 `889C3621072B847978162C4C599361571B774ADD8BA5FEECE613EB17E9800666`; `cr9123hm.mp3` 200 con el hash esperado; `penalti-cr7-portada.webp` 200 con el hash esperado. El HTML local se normalizó a LF para ser byte a byte idéntico a producción y se actualizó `C:\Users\Usuario\Downloads\Penalti-CR7.html`.

### Publicación

- Commit `a15b747` («Renueva el audio de entrada y la portada del Penalti»), push a `main`: `penalti-cr7.html`, `peques/penalti-matematico.html`, `peques/mi-mates.html`, `peques/audios/cr9123hm.mp3` y `peques/imagenes/penalti-cr7-portada.webp` (5 archivos).
- GitHub Pages tardó unas cinco comprobaciones (≈50 s) en servir el HTML nuevo y los assets; después se verificaron tamaño y hashes.
- Documentación actualizada en `ESTADO-PROYECTO.md`, `README.md`, `.github/copilot-instructions.md` y este archivo.

---

## Actualización 12/11/2026 — Juego «¿Qué hora es?» y lección de Kakashi

### Alcance

- Página nueva `peques/que-hora-es.html` para Mireia y Guest, dentro de Ciencias. El fondo `goldBG` se usa en la portada y en la lección.
- Hub con 4 tarjetas: «Aprende con Kakashi sensei» activa, y «Mira lo que se», «El día de Sakura» y «¿Qué haces, Mireia?» desactivadas con «Muy pronto».
- Tarjeta de Ciencias integrada en `peques/areas-test.html` con `image: 'imagenes/que-hora-es/portada-hora.jpg'`, subtítulo, `profiles: ['mireia','guest']` y `newFor` para ambos. El render de `kind:'page'` acepta ahora `m.image` y `m.subtitle`; las tarjetas sin imagen mantienen su emoji. Sofia no ve la tarjeta.
- Assets copiados a `peques/imagenes/que-hora-es/`: `gold-bg.jpg`, `kakashi-learn.jpg`, `naruto-hi.jpg`, `sakura-day.jpg`, `mireia-day.jpg`, `portada-hora.jpg`, `kakashi-chibi.jpg` y `kakashi-body.png` (cuerpo transparente sin brazos, generado desde el original).

### Lección y reloj

- 15 conceptos: mañana, tarde, noche, medianoche, mediodía, AM, PM, en punto, y media, y cuarto, menos cuarto, en punto AM, en punto PM, y cuarto AM, menos cuarto PM. Cada uno con explicación, 2 ejemplos clicables y un tip.
- Reloj redondo de 420 px máx., cara blanca, aro dorado y 12 números fucsia con brillo. Kakashi `kakashi-body.png` en un medallón central del 44 %.
- Dos brazos de manga: verde para la hora y azul para los minutos, con mano al final. Los pivotes están en los hombros (38,5 % y 61,5 % del ancho). Para cada hora se calcula el ángulo y la longitud desde el hombro hasta el número objetivo (radio 31 %), se acumulan grados con el sentido más corto y se anima con transición CSS de 1,25 s. La hora usa `(h%12)*30 + m*0.5`.
- Hora digital de 12 h con píldora AM/PM, frase natural, leyenda de colores y botón «Repetir movimiento» (Web Animations API). `prefers-reduced-motion` desactiva las animaciones.
- Navegación con Anterior/Siguiente, 15 puntos, flechas del teclado y Escape. Al terminar, diálogo con trofeo, «⭐ +1» y botones para repetir o volver. La estrella se suma a `ciencias` con `MiProgreso` y se persiste por perfil.

### Pruebas

- 1280×900 (escritorio) y 390×844 (móvil): hub y lección sin desbordamiento horizontal; 4 tarjetas y reloj completo; sin errores de consola.
- Recorridos los 15 conceptos: 7:00, 5:00 PM, 9:00 PM, 12:00 AM, 12:00 PM, 9:00 AM, 6:00 PM, 10:00, 3:30, 9:15, 6:45, 8:00 AM, 4:00 PM, 10:15 AM y 7:45 PM. Comprobados 12:00 AM/PM, 6:45 y 7:45; los brazos apuntan a los números correctos.
- Ejemplos clicables, Anterior/Siguiente, flechas y diálogo final comprobados. «Repetir movimiento» reinicia la animación en un entorno sin reducción de movimiento; con `prefers-reduced-motion` se mantiene quieto.
- Tarjeta de Ciencias en `areas-test.html` para `profile=guest` y `profile=mireia`, con enlace `que-hora-es.html?profile=...`; ausente con `profile=sofia`. Sin errores de consola.
- `tools/audit-refs.ps1` reconoce `que-hora-es.html` enlazada desde `areas-test.html`.
- Auditoría independiente de `web-qa`: APTO. Informe en `qa/que-hora-es-2026-11-12.md`; capturas en `C:\Users\Usuario\Downloads\material-web\`. Sin fallos bloqueantes; observaciones menores (favicon 404, puntos de 26×26 px y resolución justa del fondo y de algunas tarjetas).

### Pendiente

- Completar los tres juegos restantes (20 preguntas, Sakura y Mireia) y publicar cuando el usuario lo autorice.
- No se ha hecho commit ni push. Los archivos nuevos siguen sin seguimiento y `qa/` y otros archivos ajenos no deben incluirse.

---

## Actualización 13/11/2026 — Rediseño de la lección de Kakashi

### Cambios visuales

- Reloj reducido de 420 a 336 px; números fucsia al 16 % del ancho de la esfera (≈49 px, un 30-40 % más grandes) y con `z-index: 6` por encima de los brazos para que nunca queden tapados.
- Kakashi sin medallón: cuerpo transparente `kakashi-body.webp` (366×720, 49.254 B) al 80 % del diámetro interior, centrado por el torso (42,7392 % del ancho de la imagen) para compensar el pelo.
- Brazos transparentes recortados de las imágenes originales: `brazo-izquierdo.png` (284×490) para la hora y `brazo-derecho.png` (256×515, Chidori) para los minutos. Giran desde los hombros con pivotes en (250,5) y (35,5), longitud fija del 30 % y 32,5 % del ancho de la esfera y transición CSS de 1,25 s. El hombro de la hora se desplaza un 1 % hacia el torso.
- Retirados la leyenda «Brazo izquierdo = hora · Brazo derecho = minutos», el botón «Repetir movimiento», su CSS y su listener.
- Composición en dos columnas (reloj 390 px + panel flexible, máx. 1000 px) con panel compacto: la lección completa cabe en 1280×800 sin scroll. A ≤860 px pasa a una columna centrada de 520 px.

### Verificación

- 1280×800: `scrollWidth` 1280, `scrollHeight` 800, sin scroll; reloj 336×336, panel 584×474, números 49,28 px; sin desbordamiento horizontal.
- 900×800 y 861×800: dos columnas sin desbordamiento; 390×844: una columna, reloj 329 px, `scrollWidth` 375 (sin desbordamiento horizontal) y scroll vertical normal.
- Conceptos comprobados a 1280×800: 7:00, 12:00 AM, 12:00 PM, 3:30, 9:15, 6:45 y 7:45; brazos colocados en el ángulo correcto, números legibles por encima. En 390×844: 7:00 y 12:00 PM.
- `prefers-reduced-motion`: transición de 1e-05 s y brazos en su posición final; no rompe la colocación.
- Assets: `kakashi-body.webp` 366×720, `brazo-izquierdo.png` 284×490 y `brazo-derecho.png` 256×515 cargan completos; sin errores de consola.
- Decisión visual: al girar desde los hombros, las manos quedan sobre una circunferencia centrada en el hombro, no sobre los números. En 12:00 suben en V y las mangas rozan la cara (manos junto al 11 y al 1); en 7:00 la mano de la hora queda entre el 6 y el 7. Se probó una longitud adaptativa para que la mano llegara al número, pero inflaba mucho los brazos y tapaba más la cara; se descartó. Los números siguen por encima y son legibles.

### Publicación

- Commit `9b9ea2f` en `main`: `peques/que-hora-es.html`, los 10 assets referenciados y la tarjeta de `areas-test.html`, con la documentación actualizada. No se incluyeron `qa/`, `AGENTS.md`, los cromos ni los assets antiguos sin uso.
- Verificado en GitHub Pages: HTML nuevo en 200 (38.852 B), `kakashi-body.webp` (49.254 B), `brazo-izquierdo.png` (80.205 B), `brazo-derecho.png` (97.419 B), `portada-hora.jpg` (63.178 B) y `gold-bg.jpg` (26.536 B) en 200 con sus tipos MIME; la tarjeta de Ciencias aparece con su portada.
- La geometría de longitud fija se mantiene como decisión visual aceptada al autorizar la publicación.

---

## Actualización 14/11/2026 — «Un día en la vida de Sakura»

### Alcance

- Página nueva `peques/sakura-day.html` para Mireia y Guest, enlazada desde la tarjeta «Un día en la vida de Sakura» del hub `que-hora-es.html` con `?profile=...`.
- Portada con `0-portada.jpg`, texto de presentación, cuenta atrás de 4 s y botón «Empezar ya»; al terminar la cuenta atrás se abre el evento 1 automáticamente. El resto de eventos avanza solo con «Siguiente» tras acertar.
- Assets copiados a `peques/imagenes/que-hora-es/sakura/` (`0-portada.jpg` y `01.jpg`–`19.jpg`) y audio a `peques/audios/sakura.mp3` (333.687 B).

### Juego y reloj

- Dos recuadros: a la izquierda, imagen de Sakura, hora objetivo y título del evento; a la derecha, reloj redondo que empieza siempre en 12:00, botones AM/PM, «Confirmar» y «Siguiente».
- Agujas de hora (azul, 16 px) y minutos (fucsia, 6 px) arrastrables con pointer events y ajustables con las flechas del teclado. Los minutos van en pasos de 5; la hora se calcula con `hora + minutos/60` para que la aguja corta acompañe a la larga.
- Validación: «Siguiente» solo aparece con hora, minutos y AM/PM correctos. Mensajes específicos si falta el periodo, si la hora es correcta pero el periodo no, o si falla la hora/los minutos. Al acertar se bloquean las agujas y se anuncia la hora completa.
- 19 eventos en 12 h: 07:00, 07:30, 07:45, 08:00, 10:00, 10:30, 12:30, 13:15, 14:15, 16:00, 16:15, 17:00, 18:00, 19:00, 20:00, 21:00, 21:15, 21:30 y 22:30.
- Música `sakura.mp3` en bucle desde la portada, con intento de autoplay, aviso si el navegador lo bloquea y reintento al primer gesto. Botón «🔊/🔇 Música» que silencia solo la música y persiste por perfil en `mundoAprendizajeSakuraMusicMutedV1_<perfil>`.
- Final: modal con trofeo, «Repetir el día» y vuelta a los juegos; suma 1 estrella de oro a `ciencias` una sola vez por partida con `MiProgreso`.

### Pruebas

- Recorridos automáticamente los 19 eventos con arrastre sintético: todos aceptan su hora y minutos y avanzan; el modal final y la estrella aparecen. Estrella verificada con persistencia: el oro de `ciencias` pasó de 1 a 2 al completar el día y el progreso de invitado se restauró después de la prueba.
- Casos negativos: sin AM/PM no avanza y avisa; hora correcta con periodo incorrecto avisa; hora incorrecta no avanza; el evento siguiente reinicia el reloj a 12:00 y limpia el periodo.
- Teclado comprobado en ambas agujas; mute comprobado (pausa, reanudación y `1`/`0` en localStorage). Cuenta atrás 4 → 3 → 1 y salto al evento 1 a los ~4,4 s.
- Layout: 1280×800 sin scroll (`scrollWidth` 1280, `scrollHeight` 800); 390×844 medido en iframe, `scrollWidth` 390 y `scrollHeight` 1093, sin desbordamiento horizontal. Sin errores de consola.
- Navegación desde el hub comprobada: la tarjeta enlaza a `sakura-day.html?profile=guest` y la vuelta conserva el perfil. Capturas de referencia en `C:\Users\Usuario\AppData\Local\Temp\opencode\sak-e1b-1280.png`, `sak-e1b-390.png` y `sak-startb-390.png`.

### Publicación

- Commit `aee3daf` en `main`: `peques/sakura-day.html`, los 20 JPG, `peques/audios/sakura.mp3`, la tarjeta y el enlace de `peques/que-hora-es.html` y la documentación actualizada. No se incluyeron `qa/`, `AGENTS.md`, la imagen del capibara, los cromos de Real Madrid ni assets antiguos sin uso.
- Verificado en GitHub Pages: `sakura-day.html` 200 (32.672 B), hub `que-hora-es.html` 200 (39.151 B) con `startSakura` y el enlace a `sakura-day.html`, `sakura.mp3` 200 `audio/mp3` (333.687 B) y las 20 imágenes 200 (`image/jpeg`) con sus bytes locales exactos.
- El helper temporal `peques/_check-sakura.html` se eliminó y no se publicó.
- La tarjeta del hub usa `sakura/01.jpg`; el antiguo `peques/imagenes/que-hora-es/sakura-day.jpg` (242×251) queda sin referencias y se conserva sin borrar por la regla de no eliminar assets sin autorización.

---

## Actualización 15/11/2026 — «Mira lo que se» rediseñado

### Alcance

- Página `peques/mira-lo-que-se.html` para Mireia y Guest, enlazada desde la tarjeta 2 del hub `que-hora-es.html` (`startNaruto`) con `?profile=...`. Se actualizó el subtítulo de la tarjeta para explicar que hay que elegir el reloj correcto.
- Se reutilizan `imagenes/que-hora-es/naruto-hi.jpg` (236×181) y el fondo `gold-bg.jpg`; no se añadieron imágenes ni audios nuevos. El rediseño sustituye la versión anterior de un reloj y cuatro respuestas digitales.

### Juego

- 20 preguntas aleatorias por partida: 20 horas únicas de un banco de 144 (12 horas × 12 pasos de 5 minutos), barajadas. Se reparten 10 AM y 10 PM al azar para trabajar la diferencia entre mañana/madrugada y tarde/noche.
- Cada enunciado escribe la hora en palabras, con el periodo: «las ocho y veinte de la mañana», «las seis menos cuarto de la tarde», «la una en punto de la madrugada». Incluye en punto, y cuarto, y media, y cinco/veinte/veinticinco y menos cinco/cuarto/veinte/veinticinco.
- Cuatro relojes analógicos por pregunta, dos AM y dos PM, con una sola respuesta correcta. Distractores: la misma hora en el periodo contrario, ±1 hora en el mismo periodo y ±5 o ±10 minutos en el periodo contrario. La pareja de relojes idénticos con distinto AM/PM obliga a fijarse en la insignia del periodo.
- Relojes de respuesta con esfera blanca, aro dorado, 12 números fucsia, aguja de hora azul y de minutos naranja, e insignia AM/PM. Los botones exponen `data-hour`, `data-minute`, `data-period` y `data-correct`.
- Naruto ocupa todo el ancho de la viñeta (máx. 680 px) y la burbuja blanca con borde negro y sombra dura queda en la parte inferior del dibujo, sin tapar la cara. En escritorio ocupa el 50 % del ancho, con la cola arriba a la derecha, y la viñeta se recorta como banner (clamp de 260 a 330 px de alto según la ventana) para que los cuatro relojes queden a la vista a 1280×800; en móvil conserva la proporción 236:181 y la burbuja pasa a todo el ancho, sin kicker, con texto compacto bajo la cara. La nota «AM = mañana/madrugada · PM = tarde/noche» se muestra encima de los relojes.
- Al responder se bloquean los cuatro relojes, el correcto queda con aro verde (también si se falla) y el elegido incorrecto con aro fucsia; se anuncia la hora correcta y aparece «Siguiente». Teclado 1–4; modal final con trofeo, repetición y vuelta al hub. Estrella en `ciencias` con `MiProgreso`: oro ≥18, plata ≥14, bronce ≥10; sin estrella por debajo de 10.

### Pruebas

- Recorrido automático de 20 preguntas: 4 relojes por pregunta, exactamente una respuesta correcta, 2 AM + 2 PM y relojes con la hora del enunciado; las 20 horas son únicas.
- Resultados verificados: 20/20 oro (`¡Perfecto, 20 de 20!`), 18/20 oro, 14/20 plata, 10/20 bronce y 9/20 sin estrella, con el texto y la insignia correspondientes. La estrella de `ciencias` se incrementó y el progreso de invitado se restauró después a `gold: 1`.
- Fallo comprobado: el reloj correcto recibe un aro verde de 5 px y el elegido un aro fucsia; el feedback muestra la hora correcta y «Siguiente» queda enfocado. Teclado `1` comprobado sobre la primera opción.
- «Repetir el reto» vuelve a la pregunta 1 con 0 aciertos y cuatro relojes nuevos; el modal devuelve el foco a «Repetir el reto».
- Layout medido con iframes: 1280×800 con los cuatro relojes visibles y sin desbordamiento horizontal; 390×844 y 320×640 sin desbordamiento horizontal, con scroll vertical y los relojes en dos columnas (161 px y 126 px de ancho; esferas de 143 px y 108 px). La burbuja queda dentro de la viñeta y debajo de la cara en los tres tamaños; en 320 px la pregunta más larga ocupa tres líneas y la burbuja empieza a 139 px del borde superior de una viñeta de 220 px, por debajo del mentón. Sin errores de consola.
- Navegación del hub comprobada para Guest: `startNaruto` es un enlace activo, conserva el perfil y la vuelta desde el juego apunta al hub con el mismo perfil.

### Publicación

- Commit `2f840d1` en `main`: `peques/mira-lo-que-se.html`, `peques/que-hora-es.html` y la documentación. No se incluyeron `qa/`, `AGENTS.md`, la imagen del capibara, los cromos de Real Madrid ni assets antiguos sin uso.
- Verificado en GitHub Pages: `mira-lo-que-se.html` 200 (27.654 B), hub 200 (39.431 B), `naruto-hi.jpg` 200 (16.525 B) y `gold-bg.jpg` 200 (26.536 B), con los mismos bytes que en local.

---

## Actualización 16/11/2026 — «¿Qué haces, Mireia?»

### Alcance

- Página nueva `peques/que-haces-mireia.html` (33.060 B) para Mireia y Guest. La tarjeta 4 del hub `peques/que-hora-es.html` deja de ser un botón «Muy pronto» y pasa a ser un enlace activo (`startMireia`, badge «Disponible», kicker «Juego 4 · 20 momentos», subtítulo y CTA «Jugar ahora →»). El JS del hub reescribe el `href` con el perfil (`que-haces-mireia.html?profile=...`).
- Se reutilizan `imagenes/que-hora-es/mireia-day.jpg` (340×385) y el fondo `gold-bg.jpg`; no se añaden imágenes ni audios nuevos.
- El subagente `web-builder` agotó el límite de uso gratuito después de crear la página y activar la tarjeta; el supervisor completó los ajustes, la revisión y todas las pruebas.

### Juego

- 20 rutinas diarias de 6:45 a 21:40, barajadas en cada partida: despertarse (6:45), vestirse (7:10), desayunar (7:35), ir al colegio (8:05), clase de lengua (9:15), clase de mates (10:10), recreo (11:05), clase de ciencias (12:20), comer (13:30), leer un rato (14:15), hacer los deberes (15:40), merendar (16:25), entrenar taekwondo (17:10), jugar con amigos (18:35), ducharse (19:20), poner la mesa (19:50), cenar (20:15), cepillarse los dientes (20:45), leer un cuento (21:10) y dormir (21:40).
- Cada pregunta muestra un reloj analógico grande (esfera blanca, aro dorado, 12 números fucsia, aguja de hora azul y de minutos naranja) y tres opciones barajadas: la rutina correcta y dos distractores fijos de otras rutinas. Una sola es correcta y las tres son únicas. El `aria-label` del reloj anuncia la hora completa con el momento del día.
- El AM/PM se resuelve con una insignia del momento del día (mañana, mediodía, tarde o noche) con icono y color propio, sin mostrar la hora digital. La escena mantiene dos paneles en todos los tamaños: Mireia con burbuja compacta al pie de la viñeta (sin tapar la cara) y el reloj a la derecha.
- Al responder se bloquean las tres opciones: la correcta queda en verde y la elegida incorrecta en fucsia. El feedback escribe la hora completa y la rutina; «Siguiente» aparece tras responder y en la última pregunta pasa a «Ver resultado 🎉». Teclado 1–3. Si el botón queda fuera de la vista (320×640), se desplaza lo justo con `scrollIntoView({block:'nearest'})` para mostrarlo.
- Progreso: barra superior y «Aciertos: N». Al terminar, modal con trofeo, aciertos, repetición y vuelta al hub; estrella en `ciencias` con `MiProgreso` (`load`, `area`, `persist`): oro ≥18/20, plata ≥14/20, bronce ≥10/20, sin estrella por debajo de 10. Una estrella por partida. El foco queda atrapado en el modal, Escape lo cierra y «Repetir el día» reinicia la partida con 0 aciertos.
- Portada: `mireia-day.jpg`, presentación breve, pista «la aguja corta marca la hora y la larga, los minutos» y botón «Empezar el día». Los enlaces de vuelta conservan el perfil y apuntan al hub.

### Pruebas

- Recorrido automático de las 20 preguntas: etiquetas de hora y momento del día correctas, aguja de hora en `(h12 % 12) * 30 + m * 0.5`, aguja de minutos en `m * 6`, tres opciones únicas y exactamente una correcta. Sin discrepancias.
- Partidas verificadas: 20/20 (`¡Perfecto, 20 de 20!`, oro), 18/20 (`¡Excelente!`, oro), 14/20 (`¡Muy bien!`, plata), 10/20 (`¡Buen trabajo!`, bronce) y 9/20 (`¡Sigue practicando!`, sin estrella), con el texto y la insignia correspondientes.
- Fallo comprobado: la opción correcta queda en verde y la elegida en fucsia; el feedback muestra la hora correcta. Teclado `1` comprobado; «Siguiente» queda enfocado. Foco atrapado en el modal (Tab y Shift+Tab), Escape lo cierra y devuelve el foco; «Repetir el día» vuelve a la pregunta 1 con 0 aciertos y opciones nuevas.
- Layout medido con iframes: 1280×800 sin scroll ni desbordamiento horizontal, escena de 1000×361 y reloj de 264 px; 390×844 y 320×640 sin desbordamiento horizontal, escena de 370×240 y 285×189, relojes de 177 px y 135 px. La burbuja queda dentro de la viñeta en los tres tamaños. A 320 la insignia «Por la mañana» se partía en dos líneas y la escena saltaba de 194 a 207 px; se corrigió con `white-space:nowrap`, menos padding y un icono algo menor a ≤360 px: ahora mide 27 px y la escena se mantiene en 189 px. Con feedback y «Siguiente», 1280 y 390 caben sin scroll; en 320 la página se desplaza 33 px para mostrar el botón. Sin errores de consola.
- Hub comprobado para `guest` y `mireia`: tarjeta 4 activa, `href` con el perfil correcto, badge «Disponible», sin tarjeta «Muy pronto» y sin errores de consola. El progreso de invitado se guardó antes de las pruebas y se restauró a `{"stars":1,"rounds":0,"byGame":{},"byArea":{"ciencias":{"gold":1,"silver":0,"bronze":0}}}`.

### Publicación

- **Publicado en `8aa0bfd` y verificado en GitHub Pages.** El commit incluye `peques/que-haces-mireia.html`, `peques/que-hora-es.html` y la documentación; no se incluyeron `qa/`, `AGENTS.md`, la imagen del capibara, los cromos de Real Madrid ni assets sin uso.
- Producción: `que-haces-mireia.html` 200 (33.060 B, hash idéntico al local), hub `que-hora-es.html` 200 (39.730 B) con `startMireia` y el enlace, `mireia-day.jpg` 200 `image/jpeg` (32.616 B) y `gold-bg.jpg` 200 (26.536 B); `check-prod.ps1` correcto.
- El arnés temporal `qa/tmp-mireia-harness.html` se usó solo para las medidas y se eliminó.

## Actualización 18/11/2026 - «Banderas del mundo»

### Alcance

- Juego nuevo en Juegos: `peques/banderas-mundo.html` (40.188 B), tarjeta NEW con portada `peques/banderas/portada.svg` en `peques/areas-test.html` (módulo `banderas-mundo`, perfiles Sofia, Mireia y Guest) y etiqueta «Banderas del mundo» en `peques/mi-progreso.html`.
- Datos: `peques/banderas/datos.js` con 5 continentes y 184 países (nombre, ISO y dificultad). Banderas: 184 SVG en `peques/banderas/banderas/` (1.331.714 B) de flag-icons 7.2.3 (MIT, © Panayiotis Lipiridis), con atribución al pie. Sin peticiones externas; Windows no dibuja banderas emoji, por eso se usan archivos.
- No se modifica el mapa del mundo existente: el juego tiene su propio mapamundi SVG y se entra desde la tarjeta de Juegos.

### Funcionamiento

- Portada: mapamundi estilizado con cinco continentes clicables y etiquetas; botones grandes con el progreso de cada continente. Clic, Enter o Espacio abren el continente.
- Continente: rejilla con todas las banderas (5 columnas en escritorio, 2 en móvil). Cada bandera se marca como vista al tocarla y se guarda en `mundoAprendizajeBanderasVistasV1_<perfil>`. El quiz se desbloquea solo cuando se han tocado todas las banderas del continente.
- Quiz: modos fácil y difícil, siempre 10 preguntas aleatorias sin repetir país. Pools por dificultad con relleno del otro nivel si hacen falta (Oceanía tiene 14 países: 5 fáciles y 9 difíciles). Dos formatos alternos: bandera + 3 nombres y nombre + 3 banderas; 3 opciones únicas y una correcta del mismo continente. Teclado 1–3, feedback con la respuesta correcta, barra de progreso y «Siguiente».
- Estrellas: oro 9–10, plata 7–8, bronce 5–6 (90/70/50 %, las mismas reglas que los juegos de 20 preguntas). Se guardan por continente y dificultad en `mundoAprendizajeBanderasEstrellasV1_<perfil>` y se suma una al área `banderas` de `MiProgreso`, que aparece en Mi Progreso. La pantalla final muestra aciertos, estrella y acumulado; permite repetir, volver a las banderas o al mapamundi.
- Accesibilidad y responsive: grupos SVG con `role="button"`, `tabindex` y activación por teclado; `aria-live` en el feedback; `alt` en las banderas; foco visible; Escape vuelve al continente o al mapa; `prefers-reduced-motion` desactiva animaciones. Sin desbordamiento horizontal a 1280, 390 y 320 px; en móvil las opciones de bandera van en 3 columnas y «Siguiente» queda a la vista.

### Pruebas

- Recorrido automático de los 10 combos continente×dificultad: 10 preguntas por quiz, 10 países únicos, 3 opciones únicas, exactamente una correcta, 5 preguntas de cada formato y países del modo correcto (con relleno en Oceanía). Resultado 10/10 en todos y estrella de oro.
- Estrellas comprobadas: área `banderas` con 10 de oro tras las pruebas y registros separados por continente/dificultad; `byGame` con `banderas_<continente>_<modo>`. Progreso de invitado restaurado a `{"stars":1,"rounds":0,"byGame":{},"byArea":{"ciencias":{"gold":1,"silver":0,"bronze":0}}}`.
- Medidas con iframes: 390×844 y 320×640 sin desbordamiento horizontal, rejilla de 2 columnas y botón «Siguiente» visible (top 483/527 px). 1280×800 sin incidencias. 0 errores de consola y banderas 200.
- Estado: **local, sin commit ni publicación**, pendiente de autorización. El 18/11 se recorrieron los 10 combos continente×dificultad y el registro conservado en `qa/cdp/resultado-flujo.json` guarda los recuentos (184 países, 59 fáciles y 125 difíciles), las 184 banderas con HTTP 200 y cuatro quizzes representativos (10, 8, 5 y 3 aciertos) que cubren oro, plata, bronce y sin estrella; las pruebas del 19/11 están en `qa/shots/interaccion.json`, `qa/shots/report.json` y `qa/shots/anchos-extra.json`.

## Actualización 19/11/2026 - «Banderas del mundo»: portada real y correcciones de QA

### Portada y mapa

- El usuario aporta `Mapa Mundi + Flags\mundi-portada.jpg`; se copia a `peques/banderas/mundi-portada.jpg` (1483×839, 122.981 B) y sustituye al mapamundi SVG `portada.svg` como imagen de la tarjeta de Juegos (`areas-test.html`) y como mapa interactivo del juego. `portada.svg` se conserva sin uso.
- La imagen se muestra tal cual; encima se colocan siete placas HTML con los nombres en español («Norteamérica», «Sudamérica», «Europa», «África», «Asia», «Oceanía», «Antártida») que tapan los rótulos ingleses originales. Las placas usan `min-width` en porcentaje y `font-size:clamp(9px,1.75vw,20px)` para no salirse del mapa a 320 px.
- Zonas clicables: polígonos SVG invisibles (`fill-opacity:0`, `pointer-events:all`) generados como envolventes convexas de las máscaras de color de cada continente en la imagen. Las dos placas americanas abren el continente América; la Antártida es decorativa y no se puede pulsar. El resalte de hover es un tinte blanco y el foco de teclado un contorno discontinuo.
- Debajo del mapa siguen los cinco botones de continente con el progreso y la explicación de estrellas.

### Correcciones de QA

- Escape ya sale del quiz en cualquier momento, también desde la pantalla final, y del continente al mapamundi.
- Contraste de textos secundarios oscurecido (`#4f6b85`, `#47637e`, `#4a6379`, `#4c6579`) por encima de 4,5:1.
- Etiquetas del quiz: «mayoría de países conocidos» y «mayoría de países menos conocidos» (Oceanía no tiene 10 países de un solo nivel).
- Foco al abrir continente (título), al empezar quiz (título), al cambiar de pregunta (tarjeta) y al terminar (título del resultado); región `aria-live` para apertura, desbloqueo, número de pregunta y resultado.
- `favicon` vacío para evitar el 404; se quita el porcentaje de los chips de continente (se mantiene `X/N`).

### Pruebas (19/11)

- `qa/cdp/check-mapa.ps1`: mapa 1483×839 cargado; 1280×900, 390×844 y 320×700 sin desbordamiento horizontal, placas dentro del mapa y sin solaparse con los bordes.
- `qa/cdp/check-interaccion.ps1`: clic real en Europa y África abre su continente; las placas «Sudamérica» y «Oceanía» abren América y Oceanía; hover activo (`fill-opacity .18`); Escape desde el continente y dentro del quiz; quiz de Europa fácil completo con teclado 10/10 y oro guardado en `banderas` (`{\"gold\":1,...}`) y en `europa.facil.gold`; foco en títulos; 0 errores de consola.
- Perfil de prueba `qa-mapa` limpiado; el progreso real no se toca. Las pruebas del 18/11 siguen válidas para los 10 combos continente×dificultad.
- Estado: **local, sin commit ni publicación**, pendiente de autorización. Informe de QA en `qa/banderas-mundo-2026-11-19.md`.

## Actualización 19/11/2026 - «Banderas del mundo»: mapa por continente con banderas y audio

### Alcance

- La vista de continente deja de ser una rejilla de tarjetas y pasa a ser un **mapa del continente**: cada país se dibuja con la forma real de su territorio y se rellena con su bandera. Se abre desde el mismo mapamundi de siempre (`banderas/mundi-portada.jpg`) y el resto del juego no cambia: 184 países, dos modos de quiz y estrellas por continente y dificultad.
- 5 SVG nuevos en `peques/banderas/mapas/`: `europa.svg` (303.690 B, viewBox `380 165 212 230`, recortado para dejar fuera casi toda Rusia), `america.svg` (365.221 B, `-8 0 408 662`), `asia.svg` (462.721 B, `540 120 360 385`), `africa.svg` (229.345 B, `395 340 255 280`) y `oceania.svg` (134.015 B, `780 395 265 260`). Total 1.494.992 B y 44/28/45/53/14 países interactivos. Los vecinos del encuadre se incluyen como contexto gris no interactivo. Si un país cruza el borde (Rusia, Kiribati), su bandera se ajusta a la parte visible.
- 184 MP3 nuevos en `peques/banderas/audios/<iso>.mp3` (1.602.536 B en total), con el nombre de cada país en español.
- Geometría de `@svg-maps/world` 1.0.1 (CC BY 4.0), basada en MapSVG (`https://mapsvg.com/maps/world`). Atribución visible al pie de `banderas-mundo.html`: «Mapas: MapSVG · svg-maps (CC BY 4.0)», junto a la de flag-icons (MIT).
- Nada de esto se pide a Internet en tiempo de ejecución: mapas, banderas y audios son archivos locales del sitio.

### Funcionamiento

- Panel: el mapa se inyecta dentro de un panel azul muy oscuro con rejilla sutil. La cabecera lleva la pista «Toca un país del mapa» y el botón «🔊 Sonido / 🔇 Silencio».
- Países: cada uno es un `<g class="pais" data-code="xx" role="button" tabindex="0" aria-label="…" aria-pressed="false">` con un `<path class="silueta">` relleno con `url(#pat-xx)`. El `<pattern>` de cada país toma el bbox real de su `path` y estira con `preserveAspectRatio="none"` la bandera local `banderas/banderas/xx.svg`, de modo que cada bandera llena exactamente su territorio. Los países se dibujan de mayor a menor superficie para que los pequeños queden encima.
- Países diminutos: si el bbox mide menos de 8×8 unidades se añade un `<circle class="zona-toque">` transparente de radio 10 con `pointer-events:all`, y además toda la lista de países del continente queda accesible en un `<details>` cerrado («Ver lista de países»). La lista usa botones con bandera y nombre que llaman a la misma función `descubrir(code)` que el mapa, así que el progreso es idéntico por los dos caminos. Si el mapa no se puede cargar, el `<details>` se abre solo y se anuncia por la región `aria-live`.
- Descubrir: ratón, toque, Enter o Espacio abren la tarjeta de información (bandera + nombre), reproducen el nombre y marcan el país como visto en `mundoAprendizajeBanderasVistasV1_<perfil>`. El contador «X de N banderas», la barra y el candado del quiz se actualizan al instante; el quiz se desbloquea al ver todos los países del continente.
- Audio: un único `<audio id="audioPais">` (`preload="none"`) apunta a `banderas/audios/<iso>.mp3` al descubrir. El botón «🔊 Oírlo otra vez» repite el último clip. El botón de sonido usa `aria-pressed`/`aria-label`/`title`, silencia solo los nombres (no el resto de la página) y persiste en `mundoAprendizajeBanderasAudioV1_<perfil>` con `on`/`off`; por defecto está activado.
- Accesibilidad: Escape sigue saliendo del quiz al continente y del continente al mapamundi; el foco va al título al abrir el continente; la región `aria-live` anuncia la apertura, el desbloqueo, el nombre del país y el resultado del quiz.

### Herramientas

- `peques/banderas/herramientas/generar-mapas.ps1`: lee los continentes y países de `banderas/datos.js`, usa `qa/fuente-mundo.svg` si existe (si no, descarga `@svg-maps/world@1.0.1`), calcula los bboxes reales de cada `path` con Chrome headless por CDP (caché en `qa/cdp/_bbox-mundo.json`) y escribe los 5 SVG. Parámetros: `-Fuente`, `-BboxCache`, `-Continente` (`todos`, `europa`, `america`, `asia`, `africa`, `oceania`), `-RecalcularBbox` y `-Force` (aceptado por simetría con el generador de audios; hoy no cambia nada porque los SVG se reescriben en cada pasada). Baja la precisión de los decimales si un archivo pasa de 470 KB.
- `peques/banderas/herramientas/generar-audios.ps1`: lee los países de `datos.js` y genera un MP3 por código con Microsoft Helena (`es-ES`) mediante SpeechSynthesizer → WAV → MediaTranscoder → MP3. No rehace los MP3 existentes de más de 2 KB salvo `-Force`; `-Test` genera solo `it`, `de` y `pt`.
- `peques/banderas/herramientas/LEEME.md` documenta requisitos, comandos, licencia y estructura de salida. La fuente de trabajo `qa/fuente-mundo.svg` no se publica.

### Pruebas

- `qa/cdp/check-continente.ps1`: **todo OK**. Los 5 SVG se cargan con los códigos exactos de su continente y 0 etiquetas `<script>`; sin desbordamiento a 1280, 390 y 320 px; clic real en España → nombre «España» en la tarjeta, `audios/es.mp3` reproduciendo, contador 1/44 y país marcado como visto; Tab + Enter descubre un país y suena; Escape vuelve al mapamundi; al ver las 44 de Europa se desbloquea el quiz y se abren 10 preguntas; 0 errores de consola; 184 audios y 5 mapas responden 200. Capturas en `qa/shots/continente-*.png`.
- El perfil de prueba se limpió; el progreso real no se tocó. Las pruebas del 18/11 (10 combos continente×dificultad) y del 19/11 sobre el mapamundi siguen válidas.

### Estado

- **Local, sin commit ni publicación**, pendiente de autorización expresa del usuario. No se ha tocado el código del sitio en esta actualización de documentación. Informe de QA en `qa/banderas-mundo-2026-11-19.md`.

## Actualización 20/11/2026 - «Banderas del mundo»: Europa más grande, banderas ajustadas y zoom

### Alcance

- Petición del usuario: recortar casi toda Rusia en el mapa de Europa para agrandar el resto, corregir banderas a las que faltaban colores o símbolos y poder ampliar el mapa con facilidad.
- Europa pasa a viewBox `380 165 212 230` (antes `380 165 410 230`). El borde derecho queda en 592: conserva Ucrania (máximo x 587,5) y deja fuera cerca del 87 % de Rusia. Llegar al 90 % exigiría cortar Ucrania, así que no se hace.
- Banderas: el `<pattern>` de cada país se ancla a la **masa principal** (mayor componente conectada del `path` rasterizado), no al bbox completo. Así España muestra el escudo en su sitio, Portugal no se estira con Azores, Dinamarca no se estira con Groenlandia, EE. UU. no se estira con Alaska y Grecia no se estira con Creta. Si el rasterizado no encuentra masa clara (Kiribati, islas de un píxel), se usa el bbox completo; si el territorio cruza el borde del encuadre, el patrón se recorta a la parte visible.
- Tamaño y zoom: el SVG usa la altura de la ventana (hasta 720 px; antes 640) y el panel incorpora «🔍 Ampliar / ↺ Ver todo», que duplica el mapa (2×) dentro del mismo lienzo, con desplazamiento por arrastre o barra. El botón lleva `aria-pressed`, etiqueta y aviso por `aria-live`; al cambiar de continente o volver al mapamundi se restaura el tamaño completo y el scroll.

### Archivos

- `peques/banderas-mundo.html` (56.992 B): botón `botonZoom`, estilos `.cab-botones` y `.mapa-lienzo.zoom`, funciones `pintarBotonZoom()` y `aplicarZoom()`, arrastre con el ratón para mover el mapa ampliado, reinicio del zoom en `abrirContinente()` y `volverAlMapa()`.
- `peques/banderas/herramientas/generar-mapas.ps1`: viewBox de Europa, rasterizado de la masa principal (`ppal`) junto al bbox y uso de `ppal` con reserva al bbox completo.
- `qa/cdp/_bbox-mundo.json`: cada país guarda ahora `ppal` además del bbox.
- `peques/banderas/mapas/*.svg`: regenerados; `europa` 303.690 B, `america` 365.221 B, `asia` 462.721 B, `africa` 229.345 B, `oceania` 134.015 B (1.494.992 B en total).
- `qa/cdp/check-continente.ps1`: viewBox de Europa actualizado a `380 165 212 230`.
- `qa/cdp/audit-mapa.ps1`: bloque nuevo de zoom (1280) y comprobación de zoom en 390 y 320.

### Pruebas

- `qa/cdp/check-continente.ps1`: **TODO OK** con el nuevo recorte (mapas, 184 audios, toque, teclado, quiz, responsive y red).
- `qa/cdp/audit-mapa.ps1`: **TODO OK**. Europa a 647×702 px en 1280, 348×378 en 390 y 278×302 en 320; el zoom la lleva a 1294×1404 (2×) con desplazamiento interno, el arrastre con el ratón mueve el mapa (scroll 146×342 → 266×412), el país sigue respondiendo al toque y «↺ Ver todo» restaura tamaño y scroll. La zona de toque de Malta pasa a 61 px (1280), 32,8 px (390) y 26,2 px (320).
- Capturas nuevas: `qa/shots/qa-mapa-europa-1280.png`, `qa-mapa-europa-zoom-1280.png`, `qa-mapa-europa-390.png`, `qa-mapa-europa-320.png`; medidas en `qa/shots/qa-mapa-audit.json`.

### Estado

- **Local, sin commit ni publicación**, pendiente de autorización expresa del usuario. Informe de QA en `qa/banderas-mundo-2026-11-19.md` (sección 13).

## Actualización 21/11/2026 - «Banderas del mundo»: Asia y el resto de continentes

### Alcance

- Petición del usuario: aplicar a Asia y a los demás continentes el mismo tratamiento que a Europa (recortar el espacio desperdiciado, agrandar el mapa, banderas bien ajustadas y zoom). No hace falta material nuevo: los cinco mapas se generan del mismo `qa/fuente-mundo.svg`.
- Asia pasa a viewBox `540 270 352 232` (antes `540 120 360 385`). El encuadre es la unión de los 45 países del juego (x 546,9–884,2; y 276,3–493,5); Rusia queda fuera porque no está en la lista de Asia y solo aparecía como contexto gris. Se recorta también el Índico vacío de la derecha.
- América pasa a `-4 6 388 652` (antes `-8 0 408 662`), África a `399 345 245 273` (antes `395 340 255 280`) y Oceanía a `786 426 223 226` (antes `780 395 265 260`, cuyo borde derecho 1045 caía 35 unidades fuera del mapamundi y dejaba una franja de océano vacía). En Oceanía el encuadre usa la unión de los 14 países salvo las islas de la Línea de Kiribati (x≈27), que quedan fuera del marco como ya ocurría; las islas Gilbert sí entran.
- No se toca el código de la página: el anclaje de banderas a la masa principal (`ppal`), el recorte de patrones en el borde y el zoom 2× ya eran globales desde el 20/11. Solo cambian los encuadres y los SVG regenerados.

### Archivos

- `peques/banderas/herramientas/generar-mapas.ps1`: viewBoxes nuevos de América, Asia, África y Oceanía.
- `peques/banderas/mapas/*.svg`: regenerados — `europa` 303.690 B, `america` 362.954 B, `asia` 439.231 B, `africa` 219.999 B y `oceania` 104.710 B; 1.430.584 B en total.
- `qa/cdp/check-continente.ps1`: viewBoxes nuevos; el bloque de 1280 recorre ahora los cinco continentes (antes solo América y Oceanía) y se añade Asia a 390 px (marco ancho).
- `qa/cdp/capturas-continentes.ps1` y `qa/cdp/detalle-continente.ps1`: capturas de los cinco continentes a 1280 y capturas a 2× para revisar detalles; esperan a que las banderas se decodifiquen antes de disparar.
- `qa/banderas-mundo-2026-11-19.md`: sección 14 con las medidas y la revisión de esta iteración.

### Pruebas

- `qa/cdp/check-continente.ps1`: **TODO OK**. A 1280×900 los mapas quedan así: Europa 647×702, América 418×702, Asia 1002×660, África 630×702 y Oceanía 693×702, todos dentro del lienzo de 1002 px y sin desbordamiento horizontal. Asia a 390×844: 348×229, 45 países y sin desbordamiento. Se mantienen el clic en España, el teclado, el desbloqueo del quiz, los 184 audios y los 5 mapas en 200, sin errores de consola ni 404.
- `qa/cdp/audit-mapa.ps1`: **TODO OK** (zoom 2×, arrastre, toque de país, reinicio, responsive y red), incluida Europa a 647×702 y el zoom a 1294×1404.
- Capturas: `qa/shots/continente-{europa,america,asia,africa,oceania}-1280.png`, `continente-asia-390.png`, `detalle-{asia,africa,america}.png` y recortes `crop-*` para revisar Japón, Indonesia, Filipinas y el centro de África.

### Observaciones

- Japón: el disco rojo queda a caballo de la costa porque el patrón se ancla al centro del bbox de Honshu, que cae en el mar; se ve al ampliar, pero el país se reconoce. Es la misma lógica de masa principal que en Europa.
- Indonesia y Filipinas: al ser archipiélagos, la bandera se repite por islas y no como una sola pieza; es inherente al método de una bandera por territorio y se aceptó igual en Grecia.
- América es estrecha por su propia forma: el marco ya está ajustado, pero el panel es ancho y quedan márgenes laterales. No se deforma el mapa para llenarlos.
- Kiribati: sus islas de la Línea siguen fuera del encuadre de Oceanía y su zona de toque es una línea fina; la lista de países sigue siendo el camino fiable para descubrirla.

### Estado

- **Local, sin commit ni publicación**, pendiente de autorización expresa del usuario. Las medidas de los cinco mapas de la sección del 20/11 quedaron obsoletas con esta iteración; las actuales son las de arriba.

## Actualización 22/11/2026 - «Banderas del mundo»: América se divide en Norteamérica y Sudamérica

### Alcance

- Petición del usuario: separar Norteamérica de Sudamérica. Pasan a ser dos continentes independientes, cada uno con su mapa, su progreso de banderas vistas, su quiz de 10 preguntas y sus estrellas.
- Reparto (184 países en total, sin perder ninguno): **Norteamérica 16** (`us ca mx cu gt hn sv ni cr pa do ht jm bs tt bz`) y **Sudamérica 12** (`br ar co cl pe ve ec bo gy sr uy py`). Trinidad y Tobago se asigna a Norteamérica (Caribe, esquema de la ONU) para que Sudamérica quede en 12.
- En el mapamundi, el grupo `america` se parte en dos grupos `cont` clicables; las dos placas («Norteamérica» y «Sudamérica») apuntan ya a sus continentes respectivos en vez de abrir ambas América.
- No se aporta material nuevo: los dos mapas salen del mismo `qa/fuente-mundo.svg` y de la caché de bboxes `qa/cdp/_bbox-mundo.json`.

### Archivos

- `peques/banderas/datos.js`: el continente `america` se sustituye por `norteamerica` (color `#4fc08a`) y `sudamerica` (color `#38b2ac`); se mantienen los 184 países.
- `peques/banderas-mundo.html`: hulls del mapamundi separados en dos `.cont` con `aria-label` de 16 y 12 países, placas con sus nuevos `data-cont` y migración `migrarAmerica()` que reparte el progreso antiguo de `america` entre los dos continentes nuevos al cargar y lo guarda.
- `peques/banderas/herramientas/generar-mapas.ps1`: `ValidateSet` y `$viewBoxes` con `norteamerica = '-4 7 337 441'` y `sudamerica = '163 423 219 234'`.
- `peques/banderas/mapas/norteamerica.svg` (277.299 B, 16 países + 30 de contexto) y `sudamerica.svg` (109.539 B, 12 + 18). El antiguo `america.svg` (362.954 B) se conserva en disco pero ya no se usa; el total de los 6 mapas activos es 1.454.468 B.
- `qa/cdp/check-continente.ps1`: 6 mapas y 6 chips, viewBoxes nuevos, recorrido de los 5 continentes no europeos a 1280 y 6 comprobaciones HEAD de mapas.
- `qa/cdp/audit-mapa.ps1`: 6 chips, bloque Norteamérica/Sudamérica/Oceanía y capturas nuevas. `qa/cdp/qa-mapa-audit.ps1` queda marcado como **obsoleto** (auditoría histórica de 5 continentes).

### Pruebas

- `qa/cdp/check-continente.ps1`: **TODO OK**. Los 6 SVG tienen los códigos exactos (44/16/12/45/53/14), 0 `<script>`; a 1280×900 Norteamérica queda a 536×702 px y Sudamérica a 657×702; sin desbordamiento; se mantienen clic en España, teclado, desbloqueo del quiz, 184 audios y los 6 mapas en 200.
- `qa/cdp/audit-mapa.ps1`: **TODO OK** (zoom 2×, arrastre, país con el mapa ampliado, sonido persistente, lista de apoyo, responsive a 390/320 y red sin peticiones malas), incluida la carga de `norteamerica.svg` y `sudamerica.svg`.
- `qa/cdp/test-migracion.ps1`: **OK**. Sembrando `america: { us, br, es }`, tras recargar queda `norteamerica: { us }`, `sudamerica: { br }` y la clave antigua intacta; los chips muestran «Norteamérica 1/16» y «Sudamérica 1/12», y `es` no se copia a ninguno.
- Capturas: `qa/shots/continente-norteamerica-1280.png`, `continente-sudamerica-1280.png`, `qa-mapa-norteamerica-1280.png` y `qa-mapa-sudamerica-1280.png`. Revisión visual: Norteamérica muestra Canadá, EE. UU. con Alaska, México, Centroamérica y el Caribe, con Groenlandia en gris de contexto; Sudamérica muestra los 12 países con banderas reconocibles.

### Observaciones

- El progreso de un perfil que ya hubiera visto países en la antigua América se conserva: se copia a Norteamérica o Sudamérica según el país, sin borrar la clave antigua `america` (no destructivo).
- El reparto deja el Caribe en Norteamérica; quien busque Trinidad y Tobago la encontrará allí. La lista de países de cada continente sigue siendo el camino fiable para los territorios diminutos.
- Los mapas mantienen la misma lógica de banderas (`ppal` con reserva al bbox completo), zoom 2× y atribución CC BY 4.0.

### Estado

- **Publicado el 23/11/2026 en GitHub Pages en `f2bdc83`** y verificado, **solo para Mireia y Guest**: la tarjeta de Juegos no aparece para Sofia y su perfil no tiene acceso. Las medidas de América de las secciones del 20/11 y 21/11 quedan obsoletas: ahora son Norteamérica 536×702 y Sudamérica 657×702 a 1280×900.

### Publicación

- Publicado en `main` el 23/11/2026 en `f2bdc83` y verificado en GitHub Pages: `https://msm-srm.github.io/Aprender-es-divertido-/peques/banderas-mundo.html?profile=mireia`. Se publican los 6 mapas (1.454.468 B), las 184 banderas, los 184 audios y el mapamundi de portada.
- Acceso restringido a Mireia y Guest: en `peques/areas-test.html` el módulo `banderas-mundo` tiene `profiles:['mireia','guest']` y `newFor:['mireia','guest']`; Sofia ya no ve la tarjeta ni la etiqueta NEW.

## Actualización 24/11/2026 - Isla Real Madrid: escudo giratorio con transparencia

### Cambio

- A petición del usuario, la **placa-recuadro** de «Real Madrid» del mapa se sustituye por el **escudo girando** del GIF de gifs-animados.net, sin la marca de agua del sitio y con el **fondo transparente**.
- Origen: 292×411, 18 fotogramas de 0,14 s, 32 colores por fotograma. Se recorta la franja inferior (292×392), se rellena desde los cuatro bordes **solo el blanco exterior** (los blancos internos del escudo se conservan) y se reduce a 120×161 con media de área y alfa suave.
- Se publica como **WebP animado** `peques/imagenes/real-madrid/escudo-girando.webp` (85.384 B) con **PNG de reserva** `escudo-girando.png` (19.429 B) dentro de un `<picture>`; el GIF con fondo blanco queda en el repositorio sin uso.
- `peques/mundo-mireia.html`: `.zone-rm` mantiene el centro (16 %, 73 %), mide 1,5 × 2,01 cm (1,35 × 1,81 cm en ≤600 px) y la sombra pasa a `filter: drop-shadow`.
- Herramientas locales (no publicadas): `qa/herramientas/escudo-webp.ps1` (fotogramas + `img2webp`) y `qa/herramientas/escudo-transparente.ps1` (prueba en GIF, descartada).

### Verificación local (1280 y 390 px)

- El mapa se ve detrás del escudo, sin halo blanco ni tarjeta; el escudo gira (dos capturas separadas 0,65 s cambian).
- Clic → `areas-test.html?area=real-madrid&profile=guest`; entrada «Real Madrid · Cromos y juegos» (⚽) en la lista móvil; sin desbordamiento horizontal ni errores de consola.
- Capturas: `qa/shots/isla-rm-contexto-1280.png`, `isla-rm-x1.png`, `isla-rm-x2.png` e `isla-rm-390.png`.

### Publicación

- Publicado en `main` el 24/11/2026 en `5e0aa8b` y verificado en GitHub Pages: `https://msm-srm.github.io/Aprender-es-divertido-/peques/mundo-mireia.html?profile=guest`. Los assets `escudo-girando.webp` (85.384 B) y `escudo-girando.png` (19.429 B) responden 200; el WebP se usa en el mapa, gira, el clic abre el área y no hay errores de consola. Captura: `qa/shots/produccion-isla-rm-1280.png`.

## Actualización 25/11/2026 - Real Madrid Cromos: cartas de dos caras de Raúl y Di Stéfano

### Diseño aportado

- El usuario envió `Raul.jpeg` y `Di stefano.jpeg` (1536×1024, dos caras en la misma imagen, fondo blanco) con la instrucción de mostrarlas tal cual: «ni un porciento menos ni diferente».
- Cada imagen contiene dos cartas de 752×1008 px: margen exterior de 8 px, hueco central blanco de 16 px y margen derecho de 8 px. Se recortan por ese hueco con el encuadre exacto de cada carta, sin perder ningún píxel del diseño.
- Se guardan como JPEG de calidad 95 en `peques/real-madrid-cromos/assets/players/raul-gonzalez/anverso.jpg` (324,6 KB) y `reverso.jpg` (302,4 KB), y en `.../alfredo-di-stefano/anverso.jpg` (369,8 KB) y `reverso.jpg` (351,5 KB).

### Integración

- `data/players.json`: `cardImageFront` y `cardImageBack` para Raúl (dorsal 7) y Di Stéfano (dorsal 9); `assetPending: false`.
- `index.html`: las cartas con las dos imágenes se marcan `is-two-sided`; el anverso ocupa la cara MADRID y el reverso la cara TODOS. No se superpone ninguna placa ni dato HTML: la imagen es la carta completa. El panel HTML de carrera se conserva para CR7 y las cartas pendientes y se oculta en las de dos caras (`#backPhoto`).
- La altura del escenario se toma del alto real de la imagen; el ancho de carta pasa a `--cromo-w` para que anverso, reverso y la regla de pantallas bajas (≤820 px de alto) usen exactamente el mismo tamaño.
- Se mantiene el giro 3D, `inert`/`aria-hidden` en la cara oculta y `prefers-reduced-motion`.

### QA

- `tests/validar-datos.html`: 11 reglas, 11 PASS. Se actualizan dorsales, imágenes (CR7 una cara; Raúl y Di Stéfano anverso + reverso) y se añade la carga real de cada imagen comprobando 752×1008.
- Navegador: recorrido 10→1 hasta Raúl (03) y Di Stéfano (02), giro MADRID ↔ TODOS, mismo tamaño de anverso y reverso, sin recortes, sin desbordamiento horizontal y sin errores de consola a 1280×1000, 1280×900, 390 y 320 px.
- Capturas: `qa/shots/carta-raul-anverso-1280x1000.png`, `carta-raul-reverso-1280x1000.png`, `carta-di-stefano-anverso-1280.png`, `carta-di-stefano-reverso-1280.png`, `carta-raul-anverso-390.png` y `carta-raul-reverso-390.png`.

### Estado

- Publicado en `main` el 25/11/2026 en `bc15fd4` y verificado en GitHub Pages: las 4 imágenes responden 200; con Guest, Raúl (03) y Di Stéfano (02) giran con anverso y reverso de 752×1008 al mismo tamaño y sin errores de consola. Capturas: `qa/shots/produccion-carta-*-1280.png`.
- Falta el diseño doble de CR7 (solo existe la carta de una cara) y las otras 7 cartas.

## Actualización 26/11/2026 - Navegación de perfiles: confirmación de salida y PIN al entrar

### Cambio

- Nuevo `peques/exit-confirm.js`: popup propio (no `confirm()` nativo) con `role="alertdialog"`, «Sí» a la izquierda y «No» a la derecha en botones separados (18 px de hueco, 52 px de alto), foco inicial en «No», Escape o fondo responden «No» y el tabulador queda atrapado entre ambos. Expone `window.confirmarSalida(opciones)` y actúa sobre los controles marcados con `data-confirm-exit`, repitiendo el clic original tras confirmar.
- `peques/progress-shared.js` inyecta el popup con `new URL('exit-confirm.js', document.currentScript.src)`, de modo que funciona también en subcarpetas. Además, las 17 páginas con controles de vuelta lo cargan con `<script src="exit-confirm.js" defer>` (en `real-madrid-cromos`, `../exit-confirm.js`); `evento-especial.html` no lo cargaba de ninguna forma. Una guarda de idempotencia evita duplicar manejadores cuando coinciden la carga directa y la dinámica.
- Al confirmar la salida de un juego de Sofía se escribe `sessionStorage['mundoAprendizajeReturnSofia']` solo si la página tiene `profile=sofia`; `index.html` restaura su portada sin PIN únicamente con ese flag y una sesión local válida. Sin flag, `index.html?profile=sofia` muestra el selector y pide el PIN.
- Tras el login de Sofía, `history.replaceState` deja la URL en `index.html?profile=sofia`; `switchProfile` limpia la URL y la sesión. El botón «👧 Cambiar perfil» de `mundo-mireia.html` y el cambio de perfil del index piden confirmación. `mundo-mireia.html?profile=sofia` redirige a `index.html?profile=sofia`.
- La vuelta de `mi-progreso.html` para Sofía marca el flag al pulsar «Volver al inicio».

### Verificación local

- Popup: «Sí» en x 310–491 y «No» en x 509–690 (hueco 18 px, alto 52 px), foco inicial en «No»; Escape y fondo cierran sin salir.
- Abecedario y aventura de Sofía: «No» permanece; «Sí» vuelve a `index.html?profile=sofia` con la portada y sin PIN. Con sesión válida pero sin flag se muestra el selector.
- Juegos internos del index, `areas-test.html`, `mi-escritura.html`, `evento-especial.html`, `mundo-mireia.html` y `real-madrid-cromos`: popup correcto y 0 errores de consola.
- Un juego abierto con Mireia no escribe el flag de Sofía.

### Publicación

- Publicado en `main` el 26/11/2026 en `4cbfec9` (popup y flujo), `cefbe80` (carga con `defer` en las páginas afectadas) y `9082319` (los cuatro juegos del hub «¿Qué hora es?»); verificado en GitHub Pages: el popup aparece en el primer clic, «No» permanece, «Sí» vuelve a la portada sin PIN, sin flag se muestra el selector y no hay errores de consola.
- El flujo con PIN real solo puede probarse con el PIN del usuario; las pruebas automatizadas usan sesiones locales de revisión.

---

## Guitarra de fuego animada en el mapa de Mireia (27-28/11/2026)

El rótulo rosa «Música» está pintado dentro de `fondomundomireia` (nota musical en x 445-495, y 422-465, y píldora magenta en x 424-606, y 466-546); el botón `.zone` de Música es transparente, así que el texto visible es parte de la imagen. El usuario la quiere **sin tapar** y con la guitarra de fuego **encima del palacio de música** (x 450-620, y 355-470) y **animada**.

- Primer intento (descartado): sustituir el cartel por la guitarra sobre un resplandor de brasas; el usuario lo rechazó. El mapa volvió al original en `ec9df5c` (JPEG y los tres WebP restaurados desde `qa/guitar/backup/`); el escudo del Real Madrid no se tocó.
- No hay codificador de GIF/WebP animado en el sistema (sin `magick`, `cwebp`, `ffmpeg`, `node` ni `python`), así que la animación se hace con un **sprite horizontal**: 9 fotogramas de 200x122 con alfa real en `peques/imagenes/musica/guitarra-sprite.png` (1800x122, 381.024 B). Extraído en el navegador con `ImageDecoder` del GIF original (`qa/guitar/guitar.gif`, 302x184, fondo negro): marca de agua borrada, fondo separado con flood fill desde los bordes (umbral 112), alfa suavizado 2 pasadas, borde 10 px y dilatación de color 4 pasadas.
- CSS: `.music-guitar` (14,8 % de ancho, `aspect-ratio:200/122`, centro 41,8 % / 39,1 %, `overflow:hidden`, `pointer-events:none`) con `.mg-strip` al 900 % y `animation:mgplay .9s steps(9) infinite` (`translateX(0 → -100%)`). Se ralentiza a 2,7 s con `prefers-reduced-motion` (no se desactiva).
- Descartados: `mix-blend-mode:screen` (lava el mapa) y el PNG estático anterior `musica-guitarra.png` (se conserva como respaldo).
- Verificado en local: sprite 1800x122 cargado, 120,9 px por paso (fotogramas 1 a 9), 0 errores de consola, clic a `areas-test.html?area=musica` intacto y rótulo libre (la guitarra acaba 5 px CSS por encima de la píldora).
- Publicado en `main` en `3390c1d` (sprite animado) y `84a70d6` (movimiento reducido ralentizado a 2,7 s) y verificado en GitHub Pages el 28/11: HTML y sprite (`381.024 B`) en 200, animación activa, zona clicable y 0 errores de consola.

## Carta de dos caras de Luka Modrić en Real Madrid Cromos (30/11/2026)

El usuario aporta `modric_anverso_diamante.png` y `modric_reverso_estilo_diamante.png` (752×1008 cada uno) y pide añadirlos a los cromos «en 4.ª posición». El jugador ya estaba en `data/players.json` con `order: 4`, `assetPending: true` y `number: null`.

- Conversión a JPEG q95 con `System.Drawing` (el sistema no tiene `magick`, `cwebp`, `ffmpeg`, `node` ni `python`): `assets/players/luka-modric/anverso.jpg` (469.042 B) y `reverso.jpg` (254.035 B), sin recortar ni reescalar porque ya venían a 752×1008, el tamaño de las demás caras.
- `players.json`: `number: "04"`, `cardImageFront`, `cardImageBack` y `assetPending: false`. `index.html` ya soporta cartas de dos caras: foto real en MADRID, reverso real en TODOS y placa/panel HTML ocultos.
- QA `tests/validar-datos.html`: la regla 8 pasa a 4 dorsales (07, 9, 7 y 04), la 9 a 3 pares anverso+reverso y se actualiza el texto de la 10. Resultado **11/11 PASS**.
- Verificado en local: carta 04 con el anverso 752×1008 a 320×429 CSS, giro con el reverso, altura del escenario 429 px y 0 errores de consola.
- Publicado y verificado en GitHub Pages.

## «Completa palabras»: 160 palabras con pistas y estrellas (02/12/2026)

Sustituye el juego básico de completar una letra de `mi-escritura.html` por una actividad de 160 palabras con pista visual, definición adaptada de la RAE y cuatro niveles. Se conservan «Trazar letras» y «Ordena letras» y el hub de Escritura.

### Banco de palabras

- `peques/data/completa-palabras.json`: 160 entradas (40 fáciles, 40 normales, 50 difíciles y 30 élite), sin duplicados, de 4 a 12 letras, todas con `def`, `type`, `theme` y pista (`img` o `emoji`).
- Tipos: 124 nombres comunes, 28 verbos y 8 nombres propios (Mireia, Sofía, Naruto, Capi, Sakura, Kakashi, Cristiano y Gaara). Temas: comida, naturaleza, compras, camping, viajes, salud, escuela, coches, deporte, parque, playa, acciones y personas.
- 123 nombres usan las 200 fotos de `imagenes/capibara-vocabulario/`; los verbos usan emoji grande; los nombres propios usan retratos del proyecto (`mireia.png`, `sofia.png`, `que-hora-es/naruto-hi.jpg`, `capibara-vocabulario/capi-aventurera-poster.png`, `que-hora-es/sakura-day.jpg`, `que-hora-es/kakashi-body.webp`, `ronaldo-avatar-8bit.png`, `gaara-kunai.png`).
- Cuatro fotos nuevas en `imagenes/completa-palabras/`: `valle.jpg` (BIPROJYOTI, Wikimedia Commons, CC BY-SA 4.0), `ladera.jpg` (Neillwphoto, Flickr, CC BY-SA 2.0), `descansar.jpg` (barbourians, Flickr, CC BY-SA 2.0); «florecer» reutiliza `abecedario/f-flor.jpg` (Sam Oth, Wikimedia Commons, CC BY-SA 2.5). Las tres nuevas se reescalaron a un máximo de 900 px y JPEG q82 con `System.Drawing`.
- Validación: 160 total, 40/40/50/30, 0 duplicadas, máximo 12 letras, 0 definiciones ausentes, 0 pistas ausentes y las 134 imágenes únicas responden 200 en local. El mapeo foto↔palabra se comprobó contra `capibara-vocabulario.json`: 94 coincidencias exactas y 28 variantes válidas (p. ej. «botella de agua» → botella), 0 incorrectas.

### Mecánica

- Cada partida elige 10 palabras al azar del nivel. El uso se guarda por perfil en `completaPalabrasUsageV1_<perfil>`; una palabra no se usa más de 2 veces y, cuando quedan menos de 10 disponibles, se reinicia el contador del nivel.
- Máscaras: fácil oculta 1–2 letras (72,9 % visible de media); normal ≥60 % visible (68 %); difícil ≥50 % (53,4 %); élite ≈40 % (40,5 %). Nunca se oculta la primera letra ni se ocultan todas.
- El niño toca las letras del banco en orden. Las letras acertadas se fijan; un fallo sacude la palabra y no resta vidas. «Saltar palabra» revela la solución y no suma para la estrella.
- Estrellas con las reglas de Naruto: oro con 10 aciertos (9 en difícil y élite), plata con 8+, bronce con 6+. Una estrella por partida terminada en el área `escritura` de `MiProgreso`; el resultado muestra ORO/PLATA/BRONCE/SIN ESTRELLA y confeti solo con oro y sin `prefers-reduced-motion`.
- Pantallas: hub de Escritura → selector de 4 niveles → 10 palabras → resultado, con «Jugar otra vez», «Cambiar nivel» y «Volver a los juegos». El selector usa cuatro recuadros grandes con las imágenes de Naruto y Sasuke (`imagenes/completa-palabras/niveles/*.jpg`), solo el nombre del nivel; no muestra conteos, porcentajes ni botón «Jugar» y se entra tocando el recuadro (4 columnas en escritorio, 2 en móvil).

### Verificación

- Navegador local (`?profile=guest`): partida completa de fácil (9/10 → plata), élite 10/10 → oro, fallo de letra sin sumar, saltar palabra, repetición de partida, contador de uso máximo 2, estrellas persistidas y 0 errores de consola.
- Responsive medido a 390×844 y 320×720 con Chrome headless y `Emulation.setDeviceMetricsOverride`: `scrollWidth === clientWidth` (sin desbordamiento), slots y banco de letras dentro del ancho, palabras de 12 letras con salto de línea. Capturas en `qa/shots/completa-palabras/`.
- Se redujo la altura de la pista a 170–210 px en ≤520 px para acercar las casillas al pliegue. El chip vacío del selector pasa a «10 palabras por partida».
- Publicado en `main` en `5f1c736` y verificado en GitHub Pages: `mi-escritura.html` 200 (39.830 B), `data/completa-palabras.json` 200 (41.212 B) con 160 palabras, las 134 imágenes únicas 200 y las 4 imágenes del selector 200; partida de nivel normal y pista de Kakashi cargadas en producción (366×720), 0 errores de consola y 0 peticiones 4xx/5xx. La pista de Kakashi apuntaba al PNG local no versionado (404 en Pages) y se corrigió a `kakashi-body.webp` en `0b20883`; `bc8e250` fuerza `cache:'no-store'` para evitar un JSON obsoleto tras las actualizaciones. `b0210ed` cambia el título de 10/10 a «¡Nivel perfecto!». `0fc5c6f` rediseña el selector con las imágenes de Naruto y Sasuke: 4 recuadros sin conteos, porcentajes ni «Jugar», se entra tocando; probado a 1280 (4 columnas), 390 y 320 (2 columnas), con las 4 imágenes cargadas, sin desbordamiento y sin errores de consola.
