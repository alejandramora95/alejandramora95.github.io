---
titulo_es: "Data warehouse: todo el negocio en un solo lugar"
titulo_en: "Data warehouse: the whole business in one place"
servicio: Arquitectura de datos
area: 
fecha: 2026-11
demo:
tecnico:
---

## ES

**Problema:** la empresa quería informes automáticos y agentes de IA, pero sus datos estaban sueltos en el CRM, el ERP, las consolas de facturación y Drive. Sin una base única y al día, cada informe se armaba a mano y ningún agente tenía de dónde leer.

**Solución:** construí un data warehouse en Google Cloud. El CRM y las consolas llegan por API y el ERP por SQL Server. Todo aterriza en BigQuery y Dataform lo convierte, cada día, en una fuente única de la verdad. De ahí salen los informes en Looker Studio, las hojas de cálculo y los agentes de Gemini Enterprise.

![Arquitectura del data warehouse](assets/img/diagramas/data-warehouse-es.svg)

**Resultado:**

```resultados
Una sola fuente de la verdad | Datos sueltos en el CRM, el ERP, las consolas y Drive | Cerca de 50 tablas en un solo lugar, al día | Todas las áreas leen la misma cifra
Informes automáticos | Cada informe se armaba a mano | Unos 30 informes se actualizan solos cada día | El equipo analiza en vez de cruzar datos
Base para la IA | Ningún agente tenía de dónde leer | 3 agentes de IA leen del data warehouse | La IA responde con datos oficiales
```

## EN

**Problem:** the company wanted automated reports and AI agents, but its data was scattered across the CRM, the ERP, the billing consoles, and Drive. Without a single, up-to-date base, every report was built by hand and no agent had anywhere to read from.

**Solution:** I built a data warehouse on Google Cloud. The CRM and the consoles arrive through APIs and the ERP through SQL Server. Everything lands in BigQuery, and Dataform turns it, every day, into a single source of truth. From there come the Looker Studio reports, the spreadsheets, and the Gemini Enterprise agents.

![Data warehouse architecture](assets/img/diagramas/data-warehouse-en.svg)

**Result:**

```resultados
A single source of truth | Data scattered across the CRM, the ERP, the consoles, and Drive | About 50 tables in one place, up to date | Every team reads the same number
Automated reports | Every report was built by hand | About 30 reports update themselves every day | The team analyzes instead of cross-checking data
A foundation for AI | No agent had anywhere to read from | 3 AI agents read from the data warehouse | AI answers with official data
```
