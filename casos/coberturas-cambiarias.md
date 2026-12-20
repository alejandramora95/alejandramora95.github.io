---
titulo_es: "Coberturas cambiarias: proteger el margen cuando cambia el dólar"
titulo_en: "Currency hedging: protecting margin when the dollar moves"
resumen_es: "Finanzas recibe cada mes el informe listo y sabe cuánto falta por cubrir frente a los cambios del dólar."
resumen_en: "Every month finance receives the finished report and knows how much is left to hedge against dollar swings."
servicio: Arquitectura de datos
area: Finanzas, Informes automáticos
fecha: 2026-08
demo:
tecnico:
---

## ES

**Problema:** la empresa compraba en dólares y vendía en pesos. Para protegerse de los cambios del dólar, finanzas contrataba coberturas: acuerdos que fijan hoy el precio de los dólares que se pagarán después. El cálculo de cuánto cubrir se hacía a mano y generaba errores que costaban dinero: una parte importante del valor real quedaba sin cubrir. Si se cubría de menos, el margen quedaba expuesto. Si se cubría de más, había que comprar dólares que no se necesitaban.

**Solución:** automaticé el cálculo completo en BigQuery y Dataform. El sistema compara los pagos futuros en dólares con las coberturas ya contratadas y genera el informe solo. Antes de usar la cifra hay dos controles. El informe de revisión compara el mes anterior con el nuevo y marca "Revisar" en lo que no se explica. El reporte de integridad confirma que los datos estén completos y correctos.

![Informe automático de coberturas cambiarias](assets/img/diagramas/coberturas-cambiarias-es.svg)

**Resultado:** finanzas recibe cada mes el informe listo y sabe cuánto falta por cubrir. El equipo ya no arma el cálculo: revisa solo los casos marcados y decide.

```resultados
Un informe que se genera solo | El cálculo se armaba a mano cada mes | El informe sale automático, mes por mes | Finanzas dedica su tiempo a decidir, no a calcular
Datos revisados antes de decidir | Los errores se veían tarde o no se veían | Comparación con el mes anterior y reporte de integridad | Menos riesgo de cubrir de más o de menos
Margen mejor protegido | Una parte importante del valor quedaba sin cubrir | Se ve cuánto está cubierto y cuánto falta | La empresa se protege a tiempo del cambio de moneda
```

## EN

**Problem:** the company bought in dollars and sold in pesos. To protect itself from dollar swings, finance used hedges: agreements that fix today the price of the dollars to be paid later. Working out how much to hedge was done by hand and led to errors that cost money: a significant part of the real value was left unhedged. Hedging too little left the margin exposed. Hedging too much meant buying dollars that were not needed.

**Solution:** I automated the whole calculation in BigQuery and Dataform. The system compares future dollar payments with the hedges already in place and generates the report on its own. Two controls run before the number is used. The review report compares the previous month with the new one and marks "Review" on anything it cannot explain. The integrity report confirms that the data is complete and correct.

![Automated currency hedging report](assets/img/diagramas/coberturas-cambiarias-en.svg)

**Result:** every month finance receives the finished report and knows how much is left to hedge. The team no longer builds the calculation: it reviews only the flagged cases and decides.

```resultados
A report that builds itself | The calculation was put together by hand every month | The report comes out automatically, month by month | Finance spends its time deciding, not calculating
Data checked before deciding | Errors were seen late or not at all | Comparison with the previous month and an integrity report | Less risk of hedging too much or too little
Better protected margin | A significant part of the value was left unhedged | It is clear how much is hedged and how much is left | The company protects itself in time from currency changes
```
