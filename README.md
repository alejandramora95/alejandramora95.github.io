# Portafolio · María Alejandra Mora (Mariale)

Portafolio técnico estático, bilingüe (español e inglés), de María Alejandra Mora: especialista de
datos en Google Cloud (BigQuery, Dataform, gobierno de datos, arquitectura medallion y agentes de
IA con Gemini), con formación de base en ingeniería industrial y planeación de cadena de
abastecimiento.

Sitio publicado: https://alejandramora95.github.io/

## Qué contiene

| Archivo o carpeta | Qué contiene |
|---|---|
| `index.html` | La página. Botón ES/EN en la esquina superior derecha. |
| `assets/` | Estilos, JavaScript y diagramas de arquitectura. |
| `casos/` | Casos publicados y `casos.json`, la lista que lee la página. |
| `demos/` | Vista previa de cada caso con datos ficticios. |

Los nombres de cliente, empresa y persona, los montos de dinero y los identificadores internos de
los proyectos originales se omitieron a propósito.

## Cómo verlo en local

No necesita build. Sí necesita un servidor estático, porque los casos se cargan desde `casos/`:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.
