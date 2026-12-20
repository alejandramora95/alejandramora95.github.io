---
titulo_es: "Calidad de datos: saber si el informe de hoy trae datos de hoy"
titulo_en: "Data quality: knowing whether today's report has today's data"
resumen_es: "Cada área sabe si sus informes traen datos al día y qué tabla corregir primero."
resumen_en: "Every team knows whether its reports have current data and which table to fix first."
servicio: Gobernanza de datos
area: Gobernanza de datos
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** un informe que se actualiza todos los días sin error no garantiza que traiga datos nuevos. La fuente puede llevar semanas congelada mientras el informe sigue en verde, y la dirección decide con cifras viejas sin saberlo. Además, el mismo dato podía tener dos valores según la tabla que se leyera.

**Solución:** diseñé una auditoría de calidad de datos para BigQuery que solo lee: nunca escribe ni corrige. La pregunta no es "¿corrió el proceso?", sino "¿cuál de los tres relojes de esta tabla miente?": cuándo se escribió la tabla, cuándo entró la última fila y hasta qué fecha llega el contenido. Cada tabla se mide contra su propia cadencia, diaria, semanal o mensual, para que la alerta no sea una falsa alarma. El resultado es un informe por severidad para el dueño de cada dato.

![Auditoría de calidad y frescura de datos](assets/img/diagramas/calidad-frescura-datos-es.svg)

**Resultado:** cada área sabe si sus informes traen datos al día y qué tabla corregir primero.

```resultados
Informes que no engañan | Una tabla corría en verde con su origen congelado | La auditoría compara la fecha del dato con la fecha de escritura | La dirección sabe si decide con datos de hoy o con datos viejos
Un solo dueño por cuenta | El responsable de una cuenta cambiaba según la tabla en una parte de las suscripciones | Cada diferencia queda marcada con su tabla de origen | Asignaciones y comisiones sin discusión sobre quién atiende a quién
Alertas que se atienden | Un umbral igual para todas las tablas llenaba el informe de falsas alarmas | Cada tabla se mide contra su propia cadencia | El equipo corrige solo lo que importa, por orden de severidad
```

## EN

**Problem:** a report that updates every day without errors does not guarantee new data. The source can be frozen for weeks while the report stays green, and leadership decides on old figures without knowing it. On top of that, the same data point could have two values depending on which table was read.

**Solution:** I designed a read-only data quality audit for BigQuery: it never writes or fixes anything. The question is not "did the process run?" but "which of this table's three clocks is lying?": when the table was written, when the last row arrived, and up to what date the content goes. Each table is measured against its own cadence, daily, weekly, or monthly, so an alert is not a false alarm. The output is a report by severity for each data owner.

![Data quality and freshness audit](assets/img/diagramas/calidad-frescura-datos-en.svg)

**Result:** every team knows whether its reports have current data and which table to fix first.

```resultados
Reports that do not mislead | A table ran green while its source was frozen | The audit compares the data date with the write date | Leadership knows whether it decides on today's data or on old data
One owner per account | An account's owner changed by table in some subscriptions | Every difference is flagged with its source table | Assignments and commissions without arguing over who serves whom
Alerts people act on | One threshold for every table filled the report with false alarms | Each table is measured against its own cadence | The team fixes only what matters, in order of severity
```
