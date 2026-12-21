# MOVE STUDIO · Proyecto 2 E1

## Marca y objetivo

Estudio conceptual de danza urbana. Su propuesta es acercar hip hop, house y popping a personas que buscan aprender pasos, ensayar y bailar en grupo. Público principal: jóvenes y adultos que empiezan o quieren retomar su práctica. Voz directa, cercana y en segunda persona. La acción principal es explorar clases y llegar a la guía de primera clase. La guía es informativa y el sitio académico funciona con enlaces internos.

## Sitio
- Inicio → `/`
- Clases → `/clases/`
- Comunidad → `/comunidad/`
- Primera clase → `/primera-clase/`

Inicio enlaza a Clases y Comunidad. Ambas conducen a Primera clase, que vuelve a Clases. El menú común y el pie permiten navegar entre las cuatro rutas.

## Sistema visual

- Negro tinta `#101014` — Fondo principal.
- Grafito `#24242B` — Tarjetas.
- Rojo acción `#B5162F` — Botón con texto blanco.
- Rojo pulso `#FF5267` — Acentos y foco en oscuro.
- Blanco `#FFFFFF` — Texto sobre fondos oscuros.
- Marfil `#F4F1ED` — Fondo editorial.
- Gris humo `#B8B5BF` — Texto secundario sobre grafito.

Blanco / tinta 18.98:1, Blanco / rojo acción 6.73:1, Humo / grafito 7.63:1, Pulso / tinta 6.02:1, Tinta / marfil 16.86:1, Rojo acción / marfil 5.98:1.
Los pares listados superan 4,5:1. Sobre marfil, usar rojo acción para el foco. Sobre tinta, usar rojo pulso.

Anton para titulares (64/40 px en portada de computadora/celular, interlineado 1,05). DM Sans para cuerpo (18/16 px, interlineado 1,55) y controles (peso 700). Archivos TTF y licencias SIL OFL en `fuentes/`. Declarar los archivos localmente, con `font-display: swap`.

## Forma y navegación

Retícula de 12 columnas con ancho máximo de 1200 px y margen mínimo de 40 px en computadora. Debajo de 768 px, apilar en una columna con margen de 20 px. Tarjetas rectas, borde de 1 px y diagonales en las fotografías. Separar texto e imagen para mantener el contraste. Cabecera con marca enlazada a Inicio, menú horizontal y estado actual subrayado. En móvil, botón Menú que revela enlaces debajo de la cabecera, con `aria-expanded`, `aria-controls` y cierre con Escape que devuelve foco al botón. Controles con área mínima de 44 × 44 px y foco visible.

Menú: entrada de 180 ms con opacidad 0→1 y desplazamiento vertical de −8→0 px. Tarjetas enlazadas: desplazamiento de −3 px en 160 ms con hover. Con `prefers-reduced-motion: reduce` mostrar los estados inmediatamente. Las fotografías son estáticas.

## Referencias
### [Brotherhood Crew](https://brotherhoodcrew.com/)

- La portada reúne una foto del crew en escena, un titular corto y dos acciones. MOVE abre con una ilustración de grupo y prioriza la entrada a Clases.
- Los accesos a Our Work y Behind The Scenes distinguen la pieza final de su proceso. MOVE reúne esas dos miradas en Comunidad, con bloques de coreografía y ensayo.

### [STEEZY Studio](https://www.steezy.co/)

- La sección de estilos enlaza opciones como Hip Hop, House y Popping. MOVE muestra esos tres estilos en fichas con descripción y nivel.
- La sección de niveles describe qué puede practicar cada persona desde su primera clase. MOVE añade un bloque con orientación concreta para quien empieza.
