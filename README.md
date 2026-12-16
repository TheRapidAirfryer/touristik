# Touristik · Propuesta de sitio web

Prototipo multipágina del rediseño web para **Touristik HN** (agencia de viajes en San Pedro Sula).

## Páginas
| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: buscador, destinos populares, paquetes destacados, beneficios y CTA |
| `paquetes.html` | Catálogo con filtros por destino, tipo, presupuesto y ofertas (`?destino=honduras`) |
| `paquete.html?id=...` | Detalle del paquete con galería, qué incluye, itinerario y reserva por WhatsApp |
| `destinos.html` | Destinos nacionales e internacionales |
| `servicios.html` | Paquetes, boletos aéreos, cruceros, renta de autos, grupos y financiamiento |
| `nosotros.html` | Empresa y valores |
| `contacto.html` | Formulario de cotización (envía a WhatsApp), mapa y preguntas frecuentes |

## Estructura
- `assets/style.css`: sistema visual (azul `#0134AA` + blanco, Poppins y Dancing Script, colores planos sin degradados).
- `assets/app.js`: encabezado y pie compartidos, iconos, datos de paquetes (`PKG`) y funciones de WhatsApp.

Para editar paquetes, modifica el arreglo `PKG` en `assets/app.js`.

## Notas
- Precios de Honduras tomados de touristikhn.com (diciembre 2026). Los internacionales se muestran "a cotizar".
- Las fotos internacionales son de Unsplash y sirven de referencia. Los flyers de hoteles (`assets/img/`) son las promociones de Touristik recoloreadas del rojo al azul de la marca.
- Textos entre corchetes `[ ]` son espacios a confirmar con el cliente.
