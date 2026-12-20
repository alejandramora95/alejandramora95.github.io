---
titulo_es: "Agente de rentabilidad: el margen de cada cliente, en la misma reunión"
titulo_en: "Profitability agent: every customer's margin, in the same meeting"
resumen_es: "Dirección pregunta por el margen de un cliente, un ejecutivo o un área, y decide en la misma reunión con cifras verificables."
resumen_en: "Leadership asks about the margin of a customer, an executive, or a team, and decides in the same meeting with verifiable figures."
servicio: Analítica e IA
area: Finanzas, Ventas
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** dirección y comercial querían saber cuánto margen deja cada cliente, cada ejecutivo o cada área. Cada pregunta terminaba en un Excel que tardaba días, porque había que cruzar a mano el CRM, la facturación y la tabla de rentabilidad. Y una respuesta de IA no servía si no se podía confiar en la cifra.

**Solución:** construí un agente de IA en Gemini Enterprise que lee las vistas oficiales de rentabilidad en BigQuery, calculadas cada día con Dataform. Antes de abrirlo a negocio, audité cada respuesta contra el dato real, fila por fila. Así encontré que el dato estaba bien y el error estaba en el resumen: el agente redactaba cifras de memoria. Desde entonces, el conocimiento del agente son sus reglas: cada cifra sale de una consulta, nunca promedia porcentajes entre periodos y une las tablas por identificador, no por nombre.

![Arquitectura del agente de rentabilidad](assets/img/diagramas/agente-rentabilidad-es.svg)

**Resultado:** dirección pregunta en lenguaje natural y decide en la misma reunión, con números verificables.

```resultados
Margen al instante | Cada pregunta de margen esperaba días por un Excel | Dirección pregunta por cliente, ejecutivo o área en lenguaje natural | Decide en la misma reunión, sin pedir otro informe
Cifras verificables | Un resumen podía mezclar datos correctos con cifras calculadas de memoria | Cada cifra sale de una consulta a la base oficial, con su corte y su fórmula | Nadie discute de dónde salió el número
Errores antes de llegar a negocio | Las fallas se descubrían cuando alguien ya había usado la cifra | Todas las fallas de la validación tenían una sola causa, corregida como regla permanente | La IA responde con verdad desde el primer uso
```

## EN

**Problem:** leadership and sales wanted to know how much margin each customer, each executive, or each team brings in. Every question ended in a spreadsheet that took days, because the CRM, billing, and the profitability table had to be cross-checked by hand. And an AI answer was useless if the figure could not be trusted.

**Solution:** I built an AI agent in Gemini Enterprise that reads the official profitability views in BigQuery, computed every day with Dataform. Before opening it to the business, I audited every answer against the real data, row by row. That showed the data was right and the error was in the summary: the agent wrote figures from memory. Since then, the agent's knowledge is its rules: every figure comes from a query, it never averages percentages across periods, and it joins tables by ID, not by name.

![Profitability agent architecture](assets/img/diagramas/agente-rentabilidad-en.svg)

**Result:** leadership asks in plain language and decides in the same meeting, with verifiable numbers.

```resultados
Margin on demand | Every margin question waited days for a spreadsheet | Leadership asks by customer, executive, or team in plain language | It decides in the same meeting, without asking for another report
Verifiable figures | A summary could mix correct data with figures computed from memory | Every figure comes from a query to the official base, with its cutoff and formula | Nobody argues about where the number came from
Errors caught before the business sees them | Failures surfaced after someone had already used the figure | All failures found in validation had a single cause, fixed as a permanent rule | AI answers truthfully from the first use
```
