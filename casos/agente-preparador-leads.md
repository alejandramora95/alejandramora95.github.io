---
titulo_es: Agente preparador de leads
titulo_en: Lead qualification agent
resumen_es: "El agente revisa cada empresa y entrega el lead listo. Una persona toma la decisión final."
resumen_en: "The agent checks each company and delivers the lead ready. A person makes the final decision."
servicio: Analítica e IA
area: Ventas
fecha: 2026-10
demo: demos/agente-preparador-leads/
tecnico:
---

## ES

**Problema:** antes de que un lead llegue a una persona que lo perfila, alguien tiene que validar su correo, revisar si ya existe en el histórico, cruzarlo contra el CRM y contra listas restrictivas, y tipificarlo. Ese trabajo manual se mapeó paso a paso antes de proponer automatizarlo.

![Arquitectura del agente preparador de leads](assets/img/diagramas/agente-preparador-leads-es.svg)

**Qué hice:** el punto de partida no fue el agente. Fue el levantamiento del proceso manual vigente, con sus tiempos por paso y sus reglas de descarte, documentado antes de escribir una sola instrucción de IA.

- El agente vive en Gemini Enterprise. Busca en la web, valida el correo, consulta la base de la empresa y completa los datos de contacto.
- El orden de los pasos del agente se reordenó respecto al proceso manual: primero los filtros más baratos de validar (correo, histórico), y el CRM antes que las listas restrictivas, para descartar temprano con el menor costo.
- Ante un registro del CRM que no puede confirmar, el agente no aprueba ni descarta la empresa: la deja pendiente para revisión humana, que es el comportamiento que se buscaba.

**Resultado:**

```resultados
Tiempo del equipo | El equipo buscaba y validaba cada empresa a mano, en internet y en las bases internas | El agente hace las seis revisiones y entrega el lead listo para el chequeo | Cerca de 15 % menos tiempo por empresa, sin contar la revisión humana
Sin trabajo repetido | Una empresa ya trabajada o que ya era cuenta podía volver a la lista | El agente la detecta en la base histórica y en el CRM, y la descarta con el motivo | El equipo no gasta llamadas en empresas ya gestionadas: aparecieron leads que ya eran cuentas
Decisión en manos de una persona | Cada persona reunía los datos de varias fuentes antes de decidir | La información llega reunida en el chat, y lo dudoso queda pendiente | La persona valida y asigna en un solo lugar, sin riesgo de que la IA decida sola
```

## EN

**Problem:** before a lead reaches the person who profiles it, someone has to validate its email, check whether it already exists in history, cross-check it against the CRM and restrictive lists, and classify it. That manual work was mapped step by step before proposing to automate it.

![Lead qualification agent architecture](assets/img/diagramas/agente-preparador-leads-en.svg)

**What I did:** the starting point was not the agent. It was mapping the existing manual process, with per-step timing and discard rules, documented before writing a single AI instruction.

- The agent lives in Gemini Enterprise. It searches the web, validates the email, checks the company database, and completes the contact data.
- The agent's step order was rearranged versus the manual process: the cheapest filters to validate (email, history) go first, and the CRM check comes before restrictive-list screening, so discards happen early at the lowest cost.
- When the agent cannot confirm a CRM record, it neither approves nor discards the company: it leaves it pending for human review, which is the intended behavior.

**Result:**

```resultados
Team time | The team searched for and checked every company by hand, on the web and in internal databases | The agent runs the six checks and delivers the lead ready for review | About 15% less time per company, not counting the human review
No repeated work | A company already worked, or already an account, could come back to the list | The agent finds it in the history base and the CRM, and discards it with the reason | The team does not spend calls on companies already handled: some leads turned out to be existing accounts
A person makes the call | Each person gathered data from several sources before deciding | The information arrives gathered in the chat, and doubtful cases stay pending | The person validates and assigns in one place, with no risk of the AI deciding alone
```
