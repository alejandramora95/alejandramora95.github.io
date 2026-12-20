---
titulo_es: "Analítica conversacional: el comité de producto le pregunta al dato"
titulo_en: "Conversational analytics: the product committee asks the data"
resumen_es: "El comité de producto pregunta en lenguaje natural y ve a tiempo qué clientes están dejando de usar el producto."
resumen_en: "The product committee asks in plain language and sees in time which customers are dropping the product."
servicio: Analítica e IA
area: Desarrollo de producto
fecha: 2026-11
demo: demos/analitica-conversacional/
tecnico:
---

## ES

**Problema:** en tecnología, un producto se desarrolla con información rápida. El área de producto necesitaba entender cómo usan los clientes su agente de soporte con IA, para decidir cómo desarrollarlo y comercializarlo.

**Solución:** construí un agente de IA que analiza el comportamiento de otro agente. Los datos del producto pasan por BigQuery y Dataform, y el agente responde en Gemini Enterprise con Conversational Analytics de BigQuery. Antes de automatizar una sola cifra, definí con el equipo cada indicador: qué es un usuario activo, una activación o un cliente perdido. Esos indicadores son el conocimiento del agente.

![Arquitectura de la analítica conversacional](assets/img/diagramas/analitica-conversacional-es.svg)

**Resultado:** el comité de producto toma decisiones asistidas por IA. Pregunta en lenguaje natural y el agente analiza el panorama completo en la reunión.

```resultados
Clientes en riesgo | No había forma de ver quién dejaba de usar el producto | Alerta a los 8 días sin uso | Unos 37 días de ventaja para recuperar al cliente antes de perderlo
Decisiones en la reunión | El comité veía solo lo que traía el reporte | Pregunta lo que necesita, en lenguaje natural | Decide en la misma sesión, sin esperar otro informe
Cifras confiables | Una respuesta de IA podía inventar una cifra | Cada número sale de una consulta: 100 % correcto en las pruebas | El comité decide sobre datos verificables
```

## EN

**Problem:** in technology, a product is built on fast information. The product team needed to understand how customers use its AI support agent, to decide how to develop it and take it to market.

**Solution:** I built an AI agent that analyzes the behavior of another agent. Product data flows through BigQuery and Dataform, and the agent answers in Gemini Enterprise using BigQuery Conversational Analytics. Before automating a single figure, I defined every indicator with the team: what an active user, an activation, or a lost customer is. Those indicators are the agent's knowledge.

![Conversational analytics architecture](assets/img/diagramas/analitica-conversacional-en.svg)

**Result:** the product committee makes AI-assisted decisions. It asks in plain language and the agent analyzes the full picture during the meeting.

```resultados
At-risk customers | There was no way to see who was dropping the product | Alert after 8 days without use | About 37 days of lead time to win the customer back before losing them
Decisions in the meeting | The committee only saw what the report included | It asks what it needs, in plain language | It decides in the same session, without waiting for another report
Trustworthy figures | An AI answer could make up a number | Every number comes from a query: 100% correct in testing | The committee decides on verifiable data
```
