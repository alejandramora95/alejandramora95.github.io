---
titulo_es: Gobernanza del modelo de comisiones
titulo_en: Commission model governance
servicio: Gobierno de datos
area: Finanzas, Comercial
fecha: 2026-09
demo:
tecnico:
---

## ES

**Problema:** el modelo de compensación del equipo comercial cambió de pagar por volumen a pagar por rentabilidad, un cálculo que antes se hacía en hojas de cálculo. Para llevarlo a BigQuery había que primero demostrarle al comité de dirección, con evidencia y no con intuición, por qué el CRM no podía sostener ese cálculo tal como estaba.

```mermaid
flowchart LR
  consola["Movimiento real<br/>observado en consola"] --> clasifica{"¿Existe esa<br/>categoría en el CRM?"}
  clasifica -->|"sí"| correcto["Clasificación<br/>coincide"]
  clasifica -->|"no"| error["Cae por defecto<br/>en 'Renovación'"]
  error --> comite["Comité: derivar el tipo<br/>desde consola"]
  comite --> cuarentena["Registro en error:<br/>cuarentena, no corrección silenciosa"]
```

**Qué hice:** no le atribuí el error a quien diligenciaba el CRM. Lo rastreé hasta el catálogo de opciones del formulario: si la opción correcta no existe para elegir, no es un error de captura, es un error de diseño.

- Capa gold dedicada en BigQuery para el cumplimiento de meta, el rebate de uso y la tasa de renovación, con reglas de valoración explícitas (el movimiento se valora contra el contrato, nunca contra el mes anterior).
- El caso de negocio se presentó al comité en tres documentos con públicos distintos: el marco teórico, la propuesta general y las láminas de decisión, para no mezclar el argumento técnico con el que necesita la dirección.

**Resultado:**

- Se midió un 31,2 % de error de clasificación entre el tipo de movimiento que registraba el CRM y el movimiento real observado en consola (205 de 658 registros comparados). Con un criterio más estricto esa cifra sube a 34,5 %, y se reporta con esa dependencia explícita.
- La causa raíz no era un error de captura: el CRM no tenía la opción de registrar como tales ciertos tipos de movimiento, así que esos casos caían siempre, por diseño del formulario, en una categoría genérica.
- Un grupo de 85 suscripciones activas en la consola del proveedor no tenía visibilidad en la tabla de rentabilidad por falta de enlace de identificador de cliente o de producto: no estaban mal llenadas, estaban vacías.
- De las oportunidades que agrupaban más de una suscripción, en algo más de un tercio (70 de 199, un 35,2 %) las suscripciones tenían movimientos distintos entre sí, pero el CRM solo permitía un tipo para toda la oportunidad: el campo vivía en un nivel más agregado que la decisión que dependía de él.
- El comité adoptó, entre otras, la decisión de que un registro con error no se corrige en silencio ni se descarta: queda marcado y en cuarentena, con motivo y responsable, hasta que alguien lo resuelva.

## EN

**Problem:** the sales team's compensation model shifted from paying on volume to paying on profitability, a calculation that used to live in spreadsheets. Moving it into BigQuery first required showing the leadership committee, with evidence rather than intuition, why the CRM as it stood could not support that calculation.

```mermaid
flowchart LR
  consola["Real movement<br/>observed in console"] --> clasifica{"Does that category<br/>exist in the CRM?"}
  clasifica -->|"yes"| correcto["Classification<br/>matches"]
  clasifica -->|"no"| error["Falls back by default<br/>to 'Renewal'"]
  error --> comite["Committee: derive the type<br/>from console"]
  comite --> cuarentena["Record flagged in error:<br/>quarantined, not silently fixed"]
```

**What I did:** I did not blame the error on whoever filled in the CRM. I traced it back to the form's catalog of options: if the right option does not exist to choose, it is not a data-entry error, it is a design error.

- Dedicated gold layer in BigQuery for goal attainment, usage rebate, and renewal rate, with explicit valuation rules (a movement is valued against the contract, never against the prior month).
- The business case was presented to the committee in three documents for different audiences: the theoretical framework, the general proposal, and the decision deck, keeping the technical argument separate from what leadership actually needed.

**Result:**

- A 31.2% classification error rate was measured between the movement type recorded in the CRM and the real movement observed in the console (205 of 658 records compared). Under a stricter criterion that figure rises to 34.5%, and it is reported with that dependency made explicit.
- The root cause was not a data-entry mistake: the CRM had no option to record certain movement types as such, so those cases always fell, by form design, into a generic catch-all category.
- A group of 85 subscriptions active in the provider's console had no visibility in the profitability table due to a missing customer or product identifier link: they were not filled in incorrectly, they were simply empty.
- Of the opportunities that grouped more than one subscription, in a bit over a third (70 of 199, 35.2%) the subscriptions had different movements from each other, yet the CRM only allowed one type for the whole opportunity: the field lived at a coarser grain than the decision that depended on it.
- The committee adopted, among other decisions, that a record with an error is not silently fixed or discarded: it is flagged and quarantined, with a reason and an owner, until someone resolves it.
