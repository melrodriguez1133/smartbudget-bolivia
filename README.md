# SmartBudget Bolivia

## Definición Funcional del Producto

---

# 1. Nombre del Producto

**SmartBudget Bolivia**

Aplicación móvil para la gestión integral de finanzas personales, planificación presupuestaria, control de deudas, ahorro y seguimiento financiero en múltiples monedas.

---

# 2. Problema que Resuelve

Muchas personas gestionan sus finanzas mediante hojas de cálculo dispersas que requieren mantenimiento manual y dificultan la obtención de información relevante para la toma de decisiones.

Esto genera problemas como:

* Desconocimiento del dinero realmente disponible.
* Dificultad para identificar obligaciones próximas a vencer.
* Falta de control sobre deudas personales.
* Escasa visibilidad sobre gastos recurrentes.
* Imposibilidad de proyectar la situación financiera futura.
* Seguimiento manual de metas de ahorro.
* Complejidad al manejar múltiples monedas.

SmartBudget Bolivia centraliza toda la información financiera personal en una única aplicación móvil, permitiendo visualizar la situación financiera actual y futura de forma clara y sencilla.

---

# 3. Público Objetivo

## Público Principal

Personas que desean administrar mejor sus finanzas personales.

### Perfil

* Profesionales independientes.
* Empleados con ingresos fijos.
* Freelancers.
* Emprendedores.
* Estudiantes con ingresos y gastos propios.
* Personas que actualmente utilizan Excel o Google Sheets para gestionar sus finanzas.

### Rango de Edad

* 18 a 55 años.

### Nivel Tecnológico

* Básico.
* Intermedio.

---

# 4. Propuesta de Valor

SmartBudget Bolivia permite conocer en cualquier momento:

* Cuánto dinero realmente está disponible.
* Cuánto dinero está comprometido.
* Qué pagos deben realizarse próximamente.
* Cuánto resta pagar de cada deuda.
* Cuánto puede destinarse al ahorro.
* Cómo evolucionan las finanzas mes a mes.

Todo esto desde una aplicación móvil simple, intuitiva y diseñada para la realidad financiera de Bolivia.

---

# 5. Objetivos del Producto

## Objetivo Principal

Ayudar a los usuarios a tomar mejores decisiones financieras mediante una planificación clara y centralizada de ingresos, gastos, deudas y ahorros.

## Objetivos Secundarios

* Reducir la dependencia de hojas de cálculo.
* Mejorar el control financiero mensual.
* Facilitar la planificación a largo plazo.
* Promover hábitos de ahorro.
* Incrementar la visibilidad de compromisos financieros futuros.

---

# 6. Funcionalidades Principales

## Gestión de Ingresos

Permitir registrar múltiples fuentes de ingreso.

### Ejemplos

* Salario principal.
* Trabajo freelance.
* Negocio propio.
* Alquileres.
* Bonificaciones.

### Funciones

* Crear ingreso.
* Editar ingreso.
* Eliminar ingreso.
* Registrar ingreso recurrente.
* Visualizar historial.

---

## Gestión de Gastos Variables

Registrar gastos no recurrentes.

### Ejemplos

* Alimentación.
* Transporte.
* Entretenimiento.
* Compras.

### Funciones

* Registrar gasto.
* Categorizar gasto.
* Consultar historial.
* Filtrar por fechas.
* Filtrar por categorías.

---

## Gestión de Gastos Fijos

Administrar gastos recurrentes mensuales.

### Ejemplos

* Internet.
* Electricidad.
* Agua.
* Streaming.
* Alquiler.

### Funciones

* Registrar gasto fijo.
* Definir monto mensual.
* Definir fecha de vencimiento.
* Activar/desactivar gasto.
* Recordatorios de vencimiento.

---

## Gestión de Cuotas Temporales

Permitir registrar obligaciones con duración definida.

### Ejemplos

* Curso pagado en 6 cuotas.
* Celular financiado en 12 cuotas.
* Crédito en 24 meses.

### Funciones

* Registrar cuota.
* Definir cantidad de meses.
* Calcular saldo restante.
* Mostrar fecha de finalización.
* Marcar cuota pagada.

---

## Gestión de Deudas Personales

Controlar dinero prestado por terceros.

### Ejemplos

* Préstamo familiar.
* Préstamo de amigo.
* Adelantos personales.

### Funciones

* Registrar deuda.
* Registrar pagos parciales.
* Calcular saldo pendiente.
* Historial de pagos.
* Fecha estimada de liquidación.

---

## Gestión de Metas de Ahorro

Permitir planificar objetivos financieros.

### Ejemplos

* Viaje.
* Laptop.
* Fondo de emergencia.
* Vehículo.

### Funciones

* Crear meta.
* Definir monto objetivo.
* Registrar aportes.
* Calcular avance.
* Mostrar porcentaje alcanzado.

---

## Soporte Multimoneda

Monedas soportadas:

* BOB
* USD
* EUR

### Funciones

* Registrar transacciones en distintas monedas.
* Conversión automática.
* Definir moneda principal.
* Mostrar equivalencias.

---

## Dashboard Financiero

Pantalla principal de resumen.

### Indicadores

* Ingresos del mes.
* Gastos del mes.
* Gastos comprometidos.
* Deudas pendientes.
* Ahorros acumulados.
* Balance disponible.
* Próximos vencimientos.

---

# 7. Entidades del Sistema

## Usuario

| Campo           | Tipo   |
| --------------- | ------ |
| id              | UUID   |
| nombre          | String |
| email           | String |
| monedaPrincipal | Enum   |

---

## Ingreso

| Campo       | Tipo    |
| ----------- | ------- |
| id          | UUID    |
| descripcion | String  |
| monto       | Decimal |
| fecha       | Date    |
| moneda      | Enum    |

---

## GastoVariable

| Campo       | Tipo    |
| ----------- | ------- |
| id          | UUID    |
| descripcion | String  |
| categoria   | String  |
| monto       | Decimal |
| fecha       | Date    |
| moneda      | Enum    |

---

## GastoFijo

| Campo            | Tipo    |
| ---------------- | ------- |
| id               | UUID    |
| descripcion      | String  |
| montoMensual     | Decimal |
| fechaVencimiento | Integer |
| activo           | Boolean |

---

## CuotaTemporal

| Campo         | Tipo    |
| ------------- | ------- |
| id            | UUID    |
| descripcion   | String  |
| montoCuota    | Decimal |
| cuotasTotales | Integer |
| cuotasPagadas | Integer |
| fechaInicio   | Date    |

---

## Deuda

| Campo          | Tipo    |
| -------------- | ------- |
| id             | UUID    |
| acreedor       | String  |
| montoOriginal  | Decimal |
| saldoPendiente | Decimal |

---

## PagoDeuda

| Campo   | Tipo    |
| ------- | ------- |
| id      | UUID    |
| deudaId | UUID    |
| monto   | Decimal |
| fecha   | Date    |

---

## MetaAhorro

| Campo     | Tipo    |
| --------- | ------- |
| id        | UUID    |
| nombre    | String  |
| objetivo  | Decimal |
| acumulado | Decimal |

---

# 8. Casos de Uso

## CU-01 Registrar Ingreso

Como usuario

Quiero registrar una fuente de ingreso

Para conocer mi disponibilidad financiera.

---

## CU-02 Registrar Gasto Variable

Como usuario

Quiero registrar gastos diarios

Para controlar mis egresos.

---

## CU-03 Registrar Gasto Fijo

Como usuario

Quiero registrar obligaciones recurrentes

Para planificar mis pagos mensuales.

---

## CU-04 Registrar Cuota Temporal

Como usuario

Quiero registrar compras financiadas

Para conocer cuánto me resta pagar.

---

## CU-05 Registrar Deuda

Como usuario

Quiero registrar dinero prestado

Para controlar el saldo pendiente.

---

## CU-06 Registrar Pago de Deuda

Como usuario

Quiero registrar pagos parciales

Para actualizar el saldo restante.

---

## CU-07 Crear Meta de Ahorro

Como usuario

Quiero establecer objetivos financieros

Para organizar mis ahorros.

---

## CU-08 Consultar Dashboard

Como usuario

Quiero visualizar mi situación financiera

Para tomar decisiones informadas.

---

# 9. Pantallas Necesarias

## Autenticación

* Login
* Registro
* Recuperar contraseña

---

## Dashboard

* Resumen financiero
* Indicadores principales
* Alertas

---

## Ingresos

* Lista
* Crear
* Editar
* Detalle

---

## Gastos Variables

* Lista
* Crear
* Editar
* Historial

---

## Gastos Fijos

* Lista
* Crear
* Editar

---

## Cuotas

* Lista
* Crear
* Detalle
* Historial de pagos

---

## Deudas

* Lista
* Crear
* Registrar pago
* Historial

---

## Metas de Ahorro

* Lista
* Crear
* Aportes
* Progreso

---

## Reportes

* Evolución mensual
* Gastos por categoría
* Flujo financiero

---

## Configuración

* Moneda principal
* Tipo de cambio
* Perfil

---

# 10. MVP (Versión 1)

## Alcance Inicial

### Incluye

✅ Registro de ingresos

✅ Registro de gastos variables

✅ Registro de gastos fijos

✅ Registro de cuotas temporales

✅ Registro de deudas

✅ Registro de pagos parciales

✅ Metas de ahorro

✅ Dashboard financiero

✅ Soporte BOB/USD/EUR

✅ Reportes básicos

---

### No Incluye

❌ Sincronización bancaria

❌ Integraciones externas

❌ IA financiera

❌ Presupuestos automáticos

❌ Recordatorios inteligentes

---

# 11. Funcionalidades Futuras

## V2

* Notificaciones de vencimiento.
* Presupuestos mensuales.
* Calendario financiero.
* Reportes avanzados.
* Exportación PDF.

---

## V3

* Sincronización con cuentas bancarias.
* Escaneo de facturas.
* OCR de recibos.
* Categorización automática.

---

## V4

* Asistente financiero con IA.
* Predicción de flujo de caja.
* Recomendaciones de ahorro.
* Detección de gastos anómalos.

---

# 12. Roadmap del Producto

## Fase 1 — MVP

Duración estimada: 8 semanas

* Autenticación.
* Dashboard.
* Ingresos.
* Gastos.
* Deudas.
* Cuotas.
* Ahorros.

---

## Fase 2 — Optimización

Duración estimada: 6 semanas

* Notificaciones.
* Calendario financiero.
* Reportes avanzados.

---

## Fase 3 — Automatización

Duración estimada: 8 semanas

* OCR.
* Automatización de registros.
* Integraciones.

---

## Fase 4 — Inteligencia Financiera

Duración estimada: 12 semanas

* IA financiera.
* Predicciones.
* Recomendaciones inteligentes.

---

# 13. Riesgos y Consideraciones

## Riesgos Técnicos

* Manejo correcto de conversiones monetarias.
* Consistencia de datos offline.
* Seguridad financiera.

---

## Riesgos de Producto

* Exceso de complejidad.
* Sobrecarga de información.
* Baja frecuencia de uso.

---

## Consideraciones de Seguridad

* Autenticación segura.
* Cifrado de información local.
* Protección de datos personales.
* Copias de seguridad.

---

# 14. Métricas de Éxito

## Producto

* Usuarios activos mensuales.
* Retención a 30 días.
* Cantidad de transacciones registradas.

## Negocio

* Tiempo promedio de uso.
* Frecuencia de registro financiero.
* Cumplimiento de metas de ahorro.

---

# Visión del Producto

SmartBudget Bolivia busca convertirse en el asistente financiero personal de referencia para usuarios bolivianos, permitiendo comprender, planificar y mejorar su salud financiera mediante una experiencia simple, accesible y centrada en la toma de decisiones.
