# Documentación de Fint

Sitio público [docs.fint.app](https://docs.fint.app), hecho con Mintlify. Lo leen instituciones, desarrolladores que integran la API y el bot de soporte. Este repo es público: no pongas datos de clientes, credenciales ni detalles internos.

## Mapa

| Dónde | Qué |
| --- | --- |
| `docs/guides/` | Guías de uso, una por tema |
| `docs/images/<guía>/` | Capturas. Se generan con pruebas automáticas del equipo, no a mano |
| `developers/` | Integraciones: webhooks, contactos, eventos e inscripciones |
| `api-reference/` | Referencia de la API, a partir del OpenAPI |
| `novedades.mdx` | Lo nuevo de cada mes |
| `docs.json` | Navegación y configuración. Una página nueva no aparece hasta que la sumás acá |

`mint.json` es el formato anterior de Mintlify: queda en el repo, pero la navegación publicada sale de `docs.json`. `essentials/` viene de la plantilla original. `snippets/` tiene piezas reutilizables, como la calculadora de costos de eventos.

## Ver los cambios

```bash
npm i -g mint
mint dev              # http://localhost:3000
mint broken-links     # hay links rotos viejos: fijate en las páginas que tocaste
```

Mergear a `main` publica.

## Cómo se escribe

Para alguien que ve Fint por primera vez, o lo está evaluando.

- **Español rioplatense**, con «vos». Frases cortas y los nombres que se ven en pantalla.
- **Contá qué logra la persona**, no cómo está hecho el sistema.
- **Cada afirmación se comprueba** en el producto actual antes de escribirla: botones, límites, mensajes de error y casos borde.
- **Variá los componentes:** `Steps` para un recorrido, `Accordion` para casos y preguntas, `Info` y `Warning` con cuentagotas. Las tablas, solo para datos que de verdad son una tabla.
- **Una imagen cuando explica algo.** El texto alternativo dice qué se ve: quién, qué estado, qué importe.
- **Links absolutos:** `/docs/guides/clientes`.
- **Cerrá con «Próximos pasos»** y tarjetas a las guías relacionadas.
- **Datos de ejemplo:** Colegio Modelo y familias inventadas. Nunca un cliente real.

Cuando cambia el producto: actualizá la guía, sus capturas y las otras guías que lo mencionan, y sumá una línea en `novedades.mdx`.
