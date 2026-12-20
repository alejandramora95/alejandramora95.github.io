---
titulo_es: "Comisiones por rentabilidad: una sola regla para todo el equipo"
titulo_en: "Profitability-based commissions: one rule for the whole team"
resumen_es: "Las comisiones pasaron de un cálculo a mano a una sola regla para todo el equipo, con cada caso dudoso marcado."
resumen_en: "Commissions went from a manual calculation to one rule for the whole team, with every doubtful case flagged."
servicio: Gobernanza de datos
area: Finanzas, Ventas
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** el equipo comercial pasó de cobrar comisiones por volumen a cobrarlas por rentabilidad. El cálculo se hacía a mano en hojas de cálculo, con criterios que cambiaban según el ejecutivo. El cálculo manual y el del sistema no daban lo mismo, y esa diferencia podía decidir si alguien cumplía o no su meta. Debajo había un problema de diseño: el CRM no tenía cómo registrar ciertos movimientos, así que había registros mal clasificados.

**Solución:** llevé las reglas del documento oficial del modelo a BigQuery y Dataform. Antes de automatizar, comparé el cálculo manual contra el del sistema, cliente por cliente, y separé cada diferencia según quién la corrige: datos, comercial, el CRM o la gerencia. Los indicadores del modelo son el margen bruto ganado, el cumplimiento de meta, la tasa de renovación, el add-on ponderado y el incentivo por uso. Un registro con error no se corrige en silencio: queda en cuarentena, con su motivo y su responsable. El comité aprobó las reglas con evidencia, no con intuición.

![Comisiones por rentabilidad con reglas explícitas](assets/img/diagramas/gobernanza-comisiones-es.svg)

**Resultado:** las comisiones se calculan con una sola regla, la del documento oficial. La persona revisora ya no rehace el cálculo: solo valida los casos que el sistema no puede confirmar.

```resultados
Una sola regla | Cada ejecutivo con criterios distintos y un cálculo a mano | Las mismas reglas para todo el equipo; lo que no tiene regla queda como pregunta | Finanzas y el ejecutivo ven la misma cifra y su origen
Pagos que sí corresponden | Se comisionaban ventas que el documento no paga e ingresos contados dos veces | El sistema aplica el documento y marca cada caso dudoso | Se evitan pagos de más o de menos, y la liquidación gana confianza
Un CRM que se puede medir | Había registros mal clasificados por el diseño del formulario | El error queda medido y en cuarentena, con motivo y responsable | El comité decidió corregir el formulario, no culpar a las personas
```

## EN

**Problem:** the sales team moved from volume-based to profitability-based commissions. The calculation was done by hand in spreadsheets, with criteria that changed by executive. The manual calculation and the system's did not match, and that gap could decide whether someone hit their target. Underneath was a design problem: the CRM had no way to record certain movements, so some records were misclassified.

**Solution:** I brought the rules of the official model document into BigQuery and Dataform. Before automating, I compared the manual calculation with the system's, customer by customer, and sorted every difference by who fixes it: data, sales, the CRM, or management. The model's indicators are gross margin earned, target attainment, renewal rate, weighted add-on, and usage incentive. A record with an error is not fixed silently: it is quarantined, with its reason and owner. The committee approved the rules on evidence, not intuition.

![Profitability-based commissions with explicit rules](assets/img/diagramas/gobernanza-comisiones-en.svg)

**Result:** commissions are calculated with a single rule, the one in the official document. The reviewer no longer redoes the calculation: they only validate the cases the system cannot confirm.

```resultados
One rule | Each executive with different criteria and a manual calculation | The same rules for the whole team; anything without a rule becomes a question | Finance and the executive see the same number and its origin
Payouts that are due | Sales the document does not pay and double-counted revenue earned commission | The system applies the document and flags every doubtful case | Overpaying and underpaying are avoided, and the payout earns trust
A CRM you can measure | Some records were misclassified because of the form's design | The error is measured and quarantined, with reason and owner | The committee chose to fix the form, not to blame people
```
