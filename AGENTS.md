# Documentación de Fint

Sitio público [docs.fint.app](https://docs.fint.app), hecho con Mintlify. Lo leen instituciones, desarrolladores que integran la API y el bot de soporte, que también lee las capturas y su texto alternativo.

**Este repo es público:** sin datos de clientes, credenciales ni detalles internos. En los ejemplos se usa Colegio Modelo, con familias inventadas.

## Qué saber antes de editar

- **`docs.json` define la navegación.** Una página nueva no aparece hasta que la sumás ahí.
- **`docs/images/` se genera desde `fint-qa`**, con pruebas de Playwright. No se edita a mano: el proceso está en `../fint-qa/skills/document-fint-feature/SKILL.md`.
- **`api-reference/` se arma con el OpenAPI de la API de desarrollo** (`api.openapi` en `docs.json`). Puede mostrar rutas que todavía no están en producción.
- **Los links internos son absolutos:** `/docs/guides/clientes`.
- Un cambio del producto lleva la guía, sus capturas, las otras guías que lo mencionan y una línea en `novedades.mdx`.

## Ver los cambios

```bash
npm i -g mint
mint dev              # http://localhost:3000
mint broken-links     # hay links rotos viejos: fijate en las páginas que tocaste
```

Mergear a `main` publica. No mergees sin que te lo pidan.
