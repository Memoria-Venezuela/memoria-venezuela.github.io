# Memoria Digital de las Víctimas de la Quinta República

Este memorial busca documentar, de forma integral y con criterios metodológicos, las muertes ocurridas en el contexto de la crisis sociopolítica y económica en Venezuela desde 1999 hasta la actualidad bajo responsabilidad probada del Estado —incluyendo casos por torturas bajo custodia o acción de funcionarios, represión en protestas, negligencias graves u otros mecanismos de coerción—, como ejercicio de memoria histórica y dignidad cívica para con la nación venezolana y el mundo libre.

El proyecto es impulsado de manera anónima por estudiantes vinculados a la Facultad de Ciencias Jurídicas y Políticas de la Universidad de Los Andes (FACIJUP · ULA) en Mérida, Venezuela. Carece de fines de lucro y no recibe financiamiento, respaldo editorial ni apoyo político de partidos, organizaciones no gubernamentales, particulares, instituciones ni entidades externas o internas.

> Esta plataforma se aloja en GitHub Pages y, como compromiso de privacidad, no incorpora:
> 
> • Analíticas propias;<br>• Cookies de seguimiento; ni<br>• Telemetría de terceros.
>
> No obstante, el alojamiento en infraestructura de terceros implica que el proveedor o las redes intermedias pueden procesar metadatos técnicos básicos de conexión (como IP o cabeceras). La referencia a marcos como la CCPA no equivale a una garantía técnica ni a inmunidad legal automática.

## Solicitud de registros

Para proponer la inclusión o revisión de un caso, procure aportar la mayor parte de los siguientes datos básicos:

1. Nombre(s) y apellido(s)
2. Fecha y lugar de nacimiento/defunción
3. Fotografía de la persona
4. Documentación y/o reportes verificables

Envíe los antecedentes verificados a este correo: timorsapientia@proton.me, indicando en el asunto: «Registro de víctima».

Por seguridad y resguardo, no incluya información sensible ni datos de contacto propios o de terceros —domicilios, centros de trabajo, documentos de identidad o referencias familiares—; limite el envío exclusivamente a los cuatro puntos señalados. Si es posible, elimine metadatos antes de adjuntar archivos, considere el uso de cifrado PGP; y censure información que lo pueda comprometer.

## Estructura del sitio

El sitio es estático y se publica directamente desde GitHub Pages:

- `index.html`: redirección de `/` a la portada según el idioma del navegador.
- `_layouts/site.html`: estructura compartida para las páginas localizadas.
- `es/` y `en/`: entradas Jekyll que generan las páginas en español e inglés.
- `assets/css/styles.css`: estilos y diseño.
- `assets/js/app.js`: interfaz, búsqueda, filtros y fichas.
- `data/cases.json`: registros del memorial.

Las rutas públicas son `/es/`, `/es/acerca/`, `/en/` y `/en/about/`. El prefijo de idioma de la URL determina el idioma mostrado; las rutas antiguas con parámetros como `?pagina=acerca-del-sitio` no se conservan.

### Añadir o editar registros

Edite `data/cases.json` como una lista JSON. Cada objeto debe tener un `id` único y puede incluir estos campos:

| Campo | Descripción |
| --- | --- |
| `id` | Identificador único, por ejemplo `m-05`. |
| `apellidos`, `nombres`, `nombre` | Apellidos, nombres y nombre completo. |
| `nacimiento`, `fallecimiento` | Fechas en formato `AAAA-MM-DD`. |
| `estado`, `lugar` | Estado y lugar relacionado con el caso. |
| `ocupacion`, `causaMuerte`, `evento` | Datos descriptivos del registro. |
| `verificacion`, `resumen`, `fuente` | Estado, contexto y fuentes documentales. |
| `foto` | URL de una fotografía, si está disponible. |

Use comillas dobles en claves y valores, separe los objetos con comas y no agregue una coma después del último objeto. El sitio descarga y valida el archivo al abrirse; para probarlo localmente, sírvalo por HTTP (por ejemplo, `python3 -m http.server`) en vez de abrir `index.html` directamente.
