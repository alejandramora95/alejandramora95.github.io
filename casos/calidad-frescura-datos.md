---
titulo_es: Auditoría de calidad y frescura de datos
titulo_en: Data quality and freshness audit
servicio: Gobierno de datos
area: 
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** un pipeline que corre todos los días sin error no significa que esté trayendo datos nuevos. La fuente de origen puede llevar semanas congelada mientras la tabla sigue reescribiéndose a diario con lo mismo de siempre, y nadie se da cuenta porque el monitoreo normal solo mira si el proceso corrió.

```mermaid
flowchart TD
  escritura["Reloj de escritura<br/>(¿cuándo tocó el pipeline la tabla?)"] --> compara{"¿El reloj del dato<br/>coincide con el de escritura?"}
  ingesta["Reloj de ingesta<br/>(¿cuándo entró la última fila?)"] --> compara
  dato["Reloj del dato<br/>(¿hasta qué fecha llega el contenido?)"] --> compara
  compara -->|"sí"| sana["Tabla sana"]
  compara -->|"no"| congelada["Congelada en verde:<br/>hallazgo crítico"]
```

**Qué hice:** la pregunta que planteé no fue "¿corrió el pipeline?", sino "¿cuál de los tres relojes de esta tabla envejece y cuál miente?". Esa distinción es la metodología completa.

- Metodología de auditoría de solo lectura (nunca escribe ni corrige) sobre metadata de BigQuery sin costo, escalada a consultas de integridad solo sobre las tablas que ya pasaron el filtro de frescura.
- El umbral de alerta de cada tabla se deriva de su propia cadencia observada (diaria, semanal, mensual), nunca de un número redondo fijo, porque un umbral genérico produce falsos positivos que hacen que el informe no se vuelva a leer.

**Resultado:**

- Una tabla corrió en verde todos los días durante 19 días seguidos mientras su origen estaba congelado. La metadata decía que se había escrito esa misma mañana, pero el contenido real tenía casi dos meses de antigüedad.
- El campo que define a quién pertenece cada cuenta discrepaba, según de qué tabla se leyera, en 61 de 226 suscripciones activas medidas.

## EN

**Problem:** a pipeline that runs every day without errors does not mean it is bringing in new data. The upstream source can be frozen for weeks while the table keeps rewriting the same content daily, and no one notices because normal monitoring only checks whether the process ran.

```mermaid
flowchart TD
  escritura["Write clock<br/>(when did the pipeline touch the table?)"] --> compara{"Does the data clock<br/>match the write clock?"}
  ingesta["Ingestion clock<br/>(when did the last row arrive?)"] --> compara
  dato["Data clock<br/>(how far does the content actually reach?)"] --> compara
  compara -->|"yes"| sana["Healthy table"]
  compara -->|"no"| congelada["Frozen in green:<br/>critical finding"]
```

**What I did:** the question I asked was not "did the pipeline run?" but "which of this table's three clocks is actually aging, and which one is lying?" That distinction is the entire methodology.

- Read-only audit methodology (never writes or fixes anything) over zero-cost BigQuery metadata, escalating to integrity queries only on tables that already passed the freshness filter.
- Each table's alert threshold is derived from its own observed cadence (daily, weekly, monthly), never from a fixed round number, because a generic threshold produces false positives that make the report stop being trusted.

**Result:**

- A table ran green every single day for 19 days straight while its source was frozen. The metadata said it had been written that very morning, but the real content was nearly two months old.
- The field that defines account ownership disagreed, depending on which table was read, in 61 of 226 active subscriptions measured.
