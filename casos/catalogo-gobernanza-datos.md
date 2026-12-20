---
titulo_es: "Gobierno de datos: saber qué tienes, de quién es y cuánto cuesta"
titulo_en: "Data governance: know what you have, who owns it, and what it costs"
resumen_es: "La empresa sabe qué tablas tiene, de quién son y qué área genera cada costo."
resumen_en: "The company knows which tables it has, who owns them, and which team generates each cost."
servicio: Gobernanza de datos
area: Gobernanza de datos
fecha: 2026-11
demo: demos/gobierno-datos/
tecnico:
---

## ES

**Problema:** la empresa quería un data warehouse, pero ya no sabía qué tenía. Nadie podía decir cuántas tablas existían en BigQuery, de quién era cada informe ni qué área generaba cada costo. Los datos crudos, los oficiales y los de informes estaban mezclados.

**Solución:** diseñé una política de gobierno de datos y un control automático en Google Cloud que la vigila: tres capas según el tipo de dato, cuatro reglas para cada tabla y un monitoreo continuo del cumplimiento.

![Política de gobierno de datos](assets/img/diagramas/gobierno-datos-es.svg)

**Resultado:**

```resultados
Saber qué tienes | Nadie sabía cuántas tablas había ni dónde | Inventario completo: decenas de proyectos y cientos de tablas | Las decisiones de datos se toman sobre un mapa completo
Costos con dueño | Ninguna tabla tenía dueño ni centro de costo | Más del 90 % de las tablas etiquetadas | Cada costo de la nube se asigna a un área
Orden que se mantiene | Datos crudos, oficiales y de informes mezclados | Cerca del 90 % cumple la política, con monitoreo continuo | Ingeniería trabaja con un estándar y control de costos
```

Hoy la política es el lineamiento del equipo de ingeniería para trabajar en BigQuery con control de costos, y la base para dar accesos por dominio.

## EN

**Problem:** the company wanted a data warehouse, but it no longer knew what it had. No one could say how many tables existed in BigQuery, who owned each report, or which team generated each cost. Raw, official, and report data were all mixed together.

**Solution:** I designed a data governance policy and an automated check on Google Cloud that monitors it: three layers by data type, four rules for every table, and continuous compliance monitoring.

![Data governance policy](assets/img/diagramas/gobierno-datos-en.svg)

**Result:**

```resultados
Know what you have | No one knew how many tables existed or where | A complete inventory: dozens of projects and hundreds of tables | Data decisions are made on a complete map
Costs with an owner | No table had an owner or cost center | More than 90% of tables labeled | Every cloud cost is assigned to a team
Order that lasts | Raw, official, and report data mixed together | Close to 90% follow the policy, with continuous monitoring | Engineering works with a standard and cost control
```

Today the policy is the engineering team's guideline for working in BigQuery with cost control, and the foundation for domain-based access.
