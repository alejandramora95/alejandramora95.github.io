---
titulo_es: Agente conversacional de rentabilidad
titulo_en: Profitability conversational agent
servicio: Analítica e IA
area: Finanzas, Comercial
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** finanzas y comercial necesitaban preguntar, en lenguaje natural, cuánto margen deja cada cliente, cada ejecutivo o cada área, sin cruzar a mano el CRM, la consola de facturación y la tabla de rentabilidad cada vez.

```mermaid
flowchart LR
  gold[("Vistas de<br/>rentabilidad")] --> agente{{"Agente<br/>conversacional"}}
  agente -->|"toda cifra sale<br/>de una consulta"| respuesta["Respuesta con cifra,<br/>corte y fórmula"]
  agente -. "antes: resumen con<br/>aritmética mental" .-> error["Resumen incorrecto<br/>(detectado y corregido)"]
```

**Qué hice:** antes de abrir el agente a negocio audité cada respuesta contra el dato real, fila por fila. Eso cambió el diagnóstico: el problema no era el dato, era que el agente redactaba el resumen de memoria en lugar de consultarlo.

- Agente de analítica conversacional de Gemini sobre las vistas gold de rentabilidad, con reglas explícitas en las instrucciones del sistema para no promediar porcentajes entre periodos ni unir tablas por nombre de texto.
- Se encontró un fallo en la comparación exacta de texto sobre nombres de persona: tres nombres tenían un espacio en blanco final invisible que los hacía desaparecer de cualquier filtro exacto. La regla nueva obliga a comparar en mayúsculas y sin espacios.

**Resultado:**

- En la validación contra datos reales, de cuatro fallas reportadas por la persona usuaria, las cuatro compartían la misma causa raíz: el agente construía el texto narrativo con aritmética mental en lugar de leerlo de una consulta.
- En el caso más revelador, las filas de detalle de la consulta eran correctas en su totalidad. El error estaba solo en el resumen ejecutivo escrito encima de esos datos correctos, lo que hacía que la respuesta pareciera confiable por la razón equivocada.
- La corrección se formalizó como regla permanente: toda cifra debe existir como una celda devuelta por una consulta de esa misma conversación. La instrucción del sistema se reescribió como un esquema estructurado en lugar de prosa libre.

## EN

**Problem:** finance and sales needed to ask, in plain language, how much margin each client, executive, or area was generating, without manually cross-referencing the CRM, the billing console, and the profitability table every single time.

```mermaid
flowchart LR
  gold[("Profitability<br/>views")] --> agente{{"Conversational<br/>agent"}}
  agente -->|"every figure comes<br/>from a query"| respuesta["Answer with figure,<br/>cutoff date and formula"]
  agente -. "before: summary written<br/>from mental math" .-> error["Incorrect summary<br/>(found and fixed)"]
```

**What I did:** before opening the agent to the business, I audited every answer against the real data, row by row. That changed the diagnosis: the problem was not the data, it was that the agent was writing the summary from memory instead of querying it.

- Gemini conversational analytics agent over the profitability gold views, with explicit system-instruction rules against averaging percentages across periods or joining tables by free-text name matching.
- A bug was found in exact-text matching on person names: three names had an invisible trailing space that made them disappear from any exact filter. The new rule forces uppercase, trimmed comparison instead.

**Result:**

- In the validation against real data, of four failures reported by the end user, all four shared the same root cause: the agent built the narrative text through mental arithmetic instead of reading it from a query.
- In the most telling case, the detail rows of the query were entirely correct. The error was only in the executive summary written on top of that correct data, which made the answer look trustworthy for the wrong reason.
- The fix was formalized as a permanent rule: every figure must exist as a cell returned by a query within that same conversation. The system instruction was rewritten as a structured schema instead of free prose.
