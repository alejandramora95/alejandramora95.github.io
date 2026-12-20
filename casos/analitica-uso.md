---
titulo_es: "Analítica de uso: saber qué clientes usan lo que compraron"
titulo_en: "Usage analytics: knowing which customers use what they bought"
resumen_es: "Cada área sabe qué clientes usan lo que compraron y actúa antes de perder a los que no."
resumen_en: "Every team knows which customers use what they bought and acts before losing those who do not."
servicio: Arquitectura de datos, Analítica e IA
area: Ventas, Desarrollo de producto
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** la empresa vendía un producto digital a otras empresas y no podía saber qué clientes usaban lo que compraron. La venta y el uso vivían en sistemas separados. El CRM daba por desplegados a clientes que nunca usaron el producto. Y cada cliente nuevo agregaba sus propias tablas y cargas, así que mantener la analítica costaba más con cada venta.

**Solución:** el pedido inicial era arreglar una métrica, pero el diagnóstico mostró dos problemas de proceso. Primero, acordé con las áreas un flujo desde la venta hasta el despliegue, con un responsable por paso y un solo dato obligatorio que une la venta con el uso. Segundo, propuse una sola carga automática para todos, con los datos de cada cliente separados. Tercero, dejé el cruce en BigQuery como fuente del agente conversacional en Gemini Enterprise, el mismo de la analítica conversacional. Los indicadores que se cruzan son el cliente vendido, el cliente desplegado y el cliente con uso real, con las mismas definiciones que usa el agente.

![Cruce de venta y uso del producto](assets/img/diagramas/analitica-uso-es.svg)

**Resultado:** cada área le pregunta al agente qué clientes usan el producto y decide qué hacer con los que no, sin pedir un informe.

```resultados
Uso real a la vista | El CRM daba por desplegados a clientes sin uso | Venta y uso se cruzan con un solo dato y el agente responde en lenguaje natural | Dirección sabe qué sector y qué add-on se usan más, y dónde vender
Renovaciones con argumentos | Clientes con meses sin actividad seguían marcados como activos | Cada cliente sin uso queda visible, con su responsable | Comercial llega a la renovación con datos de uso y actúa antes de perder al cliente
Crecer sin multiplicar el mantenimiento | Cada cliente nuevo sumaba tablas y cargas propias | Propuesta de una sola carga automática, con los datos separados por cliente | El costo de mantener la analítica deja de crecer con cada venta
```

## EN

**Problem:** the company sold a digital product to other companies and could not tell which customers used what they bought. Sales and usage lived in separate systems. The CRM marked as deployed customers who never used the product. And every new customer added its own tables and loads, so maintaining analytics cost more with every sale.

**Solution:** the initial request was to fix a metric, but the diagnosis showed two process problems. First, I agreed with the teams on a flow from sale to deployment, with one owner per step and a single required field that links the sale to usage. Second, I proposed a single automated load for everyone, with each customer's data kept separate. Third, I left the cross-check in BigQuery as a source for the conversational agent in Gemini Enterprise, the same one from the conversational analytics case. The indicators cross-checked are customer sold, customer deployed, and customer with real usage, with the same definitions the agent uses.

![Sales and product usage cross-check](assets/img/diagramas/analitica-uso-en.svg)

**Result:** every team asks the agent which customers use the product and decides what to do about those who do not, without requesting a report.

```resultados
Real usage in sight | The CRM marked customers with no usage as deployed | Sales and usage are linked by a single field and the agent answers in plain language | Leadership knows which sector and add-on are used most, and where to sell
Renewals with evidence | Customers with months of inactivity were still marked as active | Every customer without usage is visible, with its owner | Sales arrives at renewal with usage data and acts before losing the customer
Growing without multiplying maintenance | Every new customer added its own tables and loads | Proposal for a single automated load, with data kept separate per customer | The cost of maintaining analytics stops growing with every sale
```
