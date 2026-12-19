---
titulo_es: Analítica de coaching
titulo_en: Coaching analytics
servicio: Arquitectura de datos, Analítica e IA
area: Operaciones
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** un producto de coaching con IA, desplegado cliente por cliente, necesitaba analítica de uso confiable y de bajo mantenimiento. El pedido inicial era "arreglar una métrica"; el diagnóstico encontró un problema de arquitectura más grande debajo.

```mermaid
flowchart TD
  cliente1["Cliente 1:<br/>tabla propia"] --> costo["El costo de mantenimiento<br/>crece de forma lineal"]
  cliente2["Cliente 2:<br/>tabla propia"] --> costo
  clienteN["Cliente N:<br/>tabla propia"] --> costo
  costo --> diagnostico["Diagnóstico: problema de<br/>objetos, no de volumen de datos"]
  diagnostico --> propuesta["Propuesta: una sola tabla<br/>particionada y clusterizada"]
```

**Qué hice:** ordené el diagnóstico con una pregunta: ¿el problema era de volumen de datos o de volumen de objetos técnicos? Con esa distinción, una tabla con pocas filas podía seguir siendo, al mismo tiempo, un sistema caro de mantener.

- Cada cliente nuevo agregaba, por diseño, una tabla de hechos propia más varias tablas de agregación y varias cargas programadas: el costo de mantenimiento crecía de forma lineal con cada cliente, no con el volumen de datos.
- Se identificó el origen exacto de un campo de actividad que nunca se actualizaba: el proceso de carga solo insertaba el valor inicial y no existía ninguna instrucción que lo corrigiera después, en el código de la carga ni en ningún otro proceso.

**Resultado:**

- Con 8 clientes activos, el sistema ya sostenía 38 tablas y 44 configuraciones de carga programada; la tabla más grande tenía 8.172 filas. El diagnóstico concluyó que no era un problema de volumen de datos, sino de volumen de objetos técnicos.
- Un cliente llevaba 106 días sin generar un solo dato y seguía marcado como activo en el sistema, porque el campo de actividad se escribía una sola vez, al principio, y nada volvía a tocarlo nunca.
- De 19 suscripciones activas revisadas, ninguna figuraba con el estado final de "activa": 12 estaban en un estado intermedio de notificación (7 por confirmar si ya habían pasado a producción, 5 con el contrato ya vencido) y las otras 7 tenían el contrato vencido, con o sin una renovación posterior.
- De las cuentas con una suscripción vigente de ese producto, poco más de dos tercios no tenían ninguna actividad detectable en las tablas de uso, ni en su propia tabla de cliente ni en el agente de soporte compartido.
- El agente de soporte compartido registraba conversaciones de más de 60 dominios de correo distintos, y la mayoría de esos dominios no tenía ninguna suscripción asociada en el CRM: el modelo real de uso no coincidía con el modelo de venta por cliente.

## EN

**Problem:** an AI coaching product, deployed client by client, needed reliable, low-maintenance usage analytics. The original request was to "fix one metric"; the diagnosis found a bigger architecture problem underneath.

```mermaid
flowchart TD
  cliente1["Client 1:<br/>own table"] --> costo["Maintenance cost<br/>grows linearly"]
  cliente2["Client 2:<br/>own table"] --> costo
  clienteN["Client N:<br/>own table"] --> costo
  costo --> diagnostico["Diagnosis: an object-count<br/>problem, not a data-volume one"]
  diagnostico --> propuesta["Proposal: one single<br/>partitioned, clustered table"]
```

**What I did:** I organized the diagnosis around one question: was the problem data volume or technical object volume? With that distinction, a table with very few rows could still, at the same time, be an expensive system to maintain.

- Each new client added, by design, its own fact table plus several aggregation tables and several scheduled loads: maintenance cost grew linearly with each client, not with data volume.
- The exact root cause of a status field that never updated was traced: the load process only ever inserted the initial value, and no instruction anywhere, in the load code or in any other process, ever corrected it afterward.

**Result:**

- With 8 active clients, the system already carried 38 tables and 44 scheduled-load configurations; the largest table had 8,172 rows. The diagnosis concluded this was not a data-volume problem but a technical-object-volume one.
- One client had gone 106 days without generating a single data point and was still marked active in the system, because the activity flag was written once, at the start, and nothing ever touched it again.
- Of 19 active subscriptions reviewed, none showed the final "active" status: 12 were in an intermediate notified state (7 pending confirmation of go-live, 5 with the contract already expired) and the other 7 had an expired contract, with or without a later renewal.
- Of the accounts with an active subscription to that product, a bit more than two thirds had no detectable activity anywhere in the usage tables, neither in their own client table nor in the shared support agent.
- The shared support agent logged conversations from more than 60 distinct email domains, and most of those domains had no associated subscription in the CRM at all: the real usage pattern did not match the per-client sales model.
