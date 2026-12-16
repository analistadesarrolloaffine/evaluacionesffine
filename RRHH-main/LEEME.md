# 9-Box Affine — clientes KAIKA, UNIGAS y LABORATORIOS EDO

| Cliente | Usuario | Contraseña | Datos |
|---|---|---|---|
| KAIKA | kaika | kaika2026 | frontend/kaika_data.js |
| UNIGAS | unigas | unigas2026 | frontend/unigas_data.js |
| LABORATORIOS EDO | edo | edo2026 | frontend/edo_data.js |

Cada usuario solo ve los datos de su empresa.

## Personalización por cliente
- Logo de cada empresa en el 9-Box, el dashboard y los PDF (`frontend/assets/kaika-logo.png`,
  `frontend/assets/unigas-logo.png`; para los PDF van incrustados en `frontend/logos_data.js`).
- Color principal: Kaika azul (#1226b5), Unigas naranja (#c95a14), EDO azul (#13489a). Se cambia en `clients.js`.

## Informe global de la compañía
Botón "Descargar informe global" en el dashboard (`frontend/reporte_global.js`). Respeta los filtros
de área y cargo. Incluye: indicadores generales, matriz 9-Box con conteos y %, distribución por eje,
lectura ejecutiva, personas por área, competencias agrupadas, resultados por área, campana de
competencias, análisis consolidado (texto del informe de cada cliente), plan de cierre de brechas,
listado de personas por cuadrante y evaluaciones incompletas.
El análisis consolidado sale de `frontend/analisis_data.js` (tomado de los Word
"Informe consolidado de evaluación de desempeño" de KAIKA y UNIGAS). Solo se incluye en el
informe sin filtros, porque el texto describe a toda la compañía.

## Cortes del 9-Box (ambos clientes)
Sobre el puntaje en %: **bajo 0–16 · medio 16,1–84 · alto 84,1–100**, en ambos ejes.
Se usan igual en el 9-Box, el dashboard, la campana y los PDF.
En el 9-Box las nueve celdas tienen el mismo tamaño: cada rango ocupa un tercio del eje
(0–16 el primero, 16,1–84 el segundo, 84,1–100 el tercero) y los puntos se ubican dentro de su tramo. Para cambiarlos, editar
`CORTE_BAJO` y `CORTE_ALTO` en `index.html`, `dashboard.html` y `reporte_pdf.js`.

## Dashboard
- Se quitó la tarjeta "Áreas críticas" (ambos clientes).
- La campana de Gauss se muestra en % (0–100) con las zonas bajo / medio / alto marcadas
  y cuántas evaluaciones cae en cada una.
- KAIKA: todo en porcentaje y competencias agrupadas en organizacionales, de liderazgo
  y técnicas (el resto).

---

# KAIKA

**Ingreso:** abrir `frontend/login.html` · usuario `kaika` · contraseña `kaika2026`.
Los datos se leen de `frontend/kaika_data.js` (no necesita la base Oracle).

## Cálculo
- **Potencial (eje Y) = competencias**, escala 1 a 6 (en % = nota ÷ 6 × 100).
  Pesos por rol: Auto 20% · Jefe 50% · Colaborador 30%.
  Sin colaborador: Auto 40% · Jefe 60%. Sin jefe: Auto 40% · Colaborador 60%.
- **Desempeño (eje X) = indicadores**: calificación del jefe ponderada por el PESO
  de cada indicador (archivo kaika_final_con_pesos.xlsx). Notas de 1 a 10 se leen
  sobre 10; el resto como % de cumplimiento.
- **Nota final** = 70% competencias + 30% indicadores.
- Las personas sin calificación de indicadores o de competencias no se ubican en
  el 9-Box; aparecen en el botón "sin evaluación completa".

## Archivos tocados
- `frontend/index.html`, `dashboard.html`, `login.html`: tema claro y logo Affine.
- `frontend/reporte_pdf.js`: PDF en tema claro, logo Affine, escala 1-6.
- `frontend/clients.js`: cliente KAIKA con datos locales.
- `frontend/competencias_data.js`: escala configurable por cliente.
- `frontend/kaika_data.js` (nuevo): datos calculados.
- `frontend/assets/affine-logo.png` (azul) y `affine-logo-blanco.png` (original).

## Áreas
Tomadas de MATRIZ_DE_RELACION_KAIKA.xlsx (hoja USUARIOS), cruzando por cédula.
Se unificaron nombres: "Aministrativo" → Administrativo, "Talento Humano/Adm" → Talento Humano,
"Gerente General" → Gerencia. Cinco personas no están en la hoja USUARIOS y se asignaron así:
- Diego Alejandro Duran Cortes → Comercial (hoja MATRIZ DE RELACIÓN)
- Claudia Marcela Osorio Borda → Comercial (por cargo)
- Jenny Carolina Osorio Suarez → Soporte Técnico (por cargo)
- German Dario Monroy Ortiz → Comercial (por cargo, según Libro1)
- Mariaelena Bustos Trujillo → Administrativo (por cargo, según Libro1)

## Limpieza
Se eliminaron los datos, usuarios y ejemplos del cliente anterior (Comestibles).
Si alguien tenía una sesión abierta de ese cliente, el programa la cierra y lo manda al login.

## Retroalimentación en los reportes PDF
Tomada de normalfeedbcka.xlsx (RH_T_FEEDBACK) y actionsfeedkaika.xlsx (RH_T_FEEBACK_ACTIONS).
- FEEDBACK → "Aspectos a resaltar"; ASPECTS → "Recomendaciones / oportunidades de mejora".
- Acciones (cruzadas por ID_FEEDBACK): competencia (ATT3), objetivo (ATT1), acción y fecha límite.
- Se agrega como página 3 del reporte individual y del masivo.


---

# UNIGAS
Fuente: unigasproyecto.xlsx (calificaciones), Matriz_de_Evaluacion_UNIGAS (áreas),
unigasfeecbak.xlsx y unigass_feedbac_actions.xlsx (retroalimentación y plan de acción).

## Cálculo (escala 1 a 4; en % = nota / 4 × 100)
- **Desempeño (eje X) = competencias.** Pesos por rol: Auto 20% · Jefe 50% · Colaborador o Par 30%.
  Sin colaborador ni par: Auto 40% · Jefe 60%. (El Par ocupa el mismo 30% del colaborador.)
- **Potencial (eje Y) = Instrumento de Potencial**, calificado solo por el jefe (5 preguntas).
- **Nota final** = 80% competencias + 20% potencial.
- La columna PESOS de la matriz no se usa; mandan los pesos de arriba.
- Dashboard: competencias agrupadas en organizacionales (Comunicación efectiva, Innovación y mejora
  continua, Orientación al logro), administrativas (Proactividad, Sentido de urgencia) y soporte
  (Orientación a los procesos, Resiliencia), según la columna COMPETENCIA del archivo.
- 8 personas no tienen calificación completa y no se ubican en el 9-Box.
- David Jose Sierra Ariza no está en la matriz: se le asignó el área de su jefe (Gestión Humana).


---

# LABORATORIOS EDO
Fuente: reporteedo.xlsx (competencias e indicadores), Indicadores Mercadeo y Ventas 2026 (versión 2,
por cédula), INDICADORES_LAB_EDO_2026.xlsx (indicadores complementarios), matriz de usuarios (áreas),
LABEDOFEEDBACK.xlsx y FEEDBACKACTIONSEDO.xlsx (retroalimentación y plan de acción).

## Cálculo
- **Desempeño (eje X) = indicadores**, calificados por el jefe. Notas de 0 a 5 se leen sobre 5
  (5 = 100%); el resto como % de cumplimiento (tope 100). Promedio simple de los indicadores.
  Orden de fuentes: 1) Indicadores_Laboratorios_Edo_2026_con_cédula.xlsx (ENE-OCT, por cédula, 38
  personas; reemplaza al reporte cuando la persona aparece, p. ej. Daniela Valencia con 8 indicadores);
  INDICADORES_EDO_GRUPO_3.xlsx (área contable, columna TOTAL AÑO, por cédula, 9 personas) tiene la
  misma prioridad: 47 personas en total desde estos dos archivos (Lina Zuñiga reemplaza su nota del
  reporte, 91,2% → 99,7%); 2) reporte de la plataforma (72; desde el 10-12-2026 se usa ULTIMODEOD.xlsx,
  igual a reporteedo.xlsx más 25 notas de indicadores de 8 vendedores); 3) archivo de Indicadores Mercadeo y
  Ventas 2026 v2, por cédula, columna SEPT (21). 15 personas quedan sin indicadores.
  Wilmer Noreña (1118289681, Analista de Metodologías): 6 indicadores enviados por Gestión Humana el
  09-12-2026 (92,5%); "Oportunidad revisión de reportes" no se realizó y no entra al promedio.
  **Todo indicador por encima de 100% cuenta como 100%.**
  **"Gastos de Ventas / Valor Ventas" no entra al promedio**: es una razón de gasto (más bajo es mejor),
  se muestra como dato. Correcciones tomadas de Mercadeo v2 donde el archivo con cédula traía el valor
  dividido entre 10: Alberto Serpa (cartera 0,07 → 0,70) y Diego Losada (visitas 0,127 → 1,27).
  A Julio Alfaro le faltaba Ventas/Presupuesto en el archivo con cédula; se tomó de Mercadeo (0,89).
  No se usan: 1121916274 (Jairo Gutiérrez, retirado) y 16281083 (Juan Arango, Director, no está en la
  evaluación).
- **Potencial (eje Y) = competencias**, escala 1 a 4 (en % = nota / 4 × 100). Auto 40% · Jefe 60%.
- **Nota final** = 70% indicadores + 30% competencias.
- **Escala Likert de competencias** (solo clasifica, no cambia el cálculo): sobre el resultado en %
  (nota ÷ 4): 1 Crítico 0–59 · 2 Regular 60–79 · 3 Bueno 80–90 · 4 Sobresaliente 91–100.
  Se muestra en el detalle del 9-Box, el dashboard, el PDF individual y el informe global.
  En el PDF individual, "Fortalezas" son las competencias en Sobresaliente y el resto va a desarrollo.
  Se configura en `reglas.likert` dentro de `edo_data.js` (sirve para cualquier cliente).
- Informe global: incluye el análisis de "Informe_Cliente_Laboratorios_EDO_2026_v2.docx" (10-12-2026, reemplaza al
  anterior): "Lo que debe saber en una página", resumen ejecutivo, 9 recomendaciones (corto, mediano
  y largo plazo, cada una con Acción / Por qué / Responsable / Resultado esperado) y conclusiones.
  Está en `analisis_data.js` bajo la clave `edo` (las tarjetas de acción aceptan `campos` propios).
- Áreas: de la matriz de usuarios, columna J "ÁREA O DEPARTAMENTO", cruzada por cédula (153), por
  nombre (Julieth Meneses, cédula con sufijo) o, si no está en la matriz, por cargo (Neisy Carvajal y
  Naryelin Rengifo, operarias → Técnica y de Operaciones). "MERCADEO Y VENTAS - NACIO" se muestra como
  "Mercadeo y Ventas - Nacional".
- 141 personas en el 9-Box; 15 sin indicadores quedan fuera (aparecen en "sin evaluación completa").

## CÁMARA DE COMERCIO DE PEREIRA (usuario `ccp` / `ccp2026`)

Datos en `frontend/ccp_data.js` (window.EVAL_CCP), generados con `build_ccp.py` desde `indiccp.xlsx`
(EVALUACION DESEMPEÑO CCP, 131 evaluados) y `MATRIZ_DE_RELACION_FINAL_CCP_2026.xlsx`. Logo:
`assets/ccp-logo.png`, color #0a4f73.

- Competencias organizacionales (4) y específicas (21), escala 1 a 4 (en % = nota ÷ 4). Pesos:
  Jefe 60% · Autoevaluación 40%. Jorge Iván Ramírez (Presidente) solo tiene autoevaluación y Karina
  González (Directora de Registros) solo jefe: su resultado sale del rol que existe.
- Indicadores: calificación del jefe de 0 a 100 (tope 100), promedio simple de los del cargo.
- Nota final = 60% indicadores + 40% competencias (antes 30/70; cambiado el 10-12-2026).
- 9-Box como EDO: Desempeño = Indicadores · Potencial = Competencias, cortes 16 / 84, en porcentajes.
- Escala Likert de competencias igual a EDO (Crítico 0–59, Regular 60–79, Bueno 80–90,
  Sobresaliente 91–100); solo clasifica, no cambia el cálculo.
- Áreas: hoja USUARIOS de la matriz, columna J, por cédula (130) o por nombre (Carmen Juliana
  Arboleda). "JURÍDICA DE REGISTROS" se unifica con "Jurídica de Registros".
- Indicadores enviados aparte (10-12-2026) para quienes el reporte no trae: Jorge Iván Ramírez
  (Presidente) un indicador, cumplimiento integral del PAT 100%; Gloria Patricia Duque, 4 indicadores de
  Indicadores_Gloria_Patricia_Duque_2.xlsx (nota del evaluador 1 = 100%); Carmen Elena Vallejo y Martha
  Islena Lazo (Auxiliar de Servicios Generales): el cargo no tiene indicadores, 100 simbólico para el 9-Box.
- 131 personas en el 9-Box.
- Retroalimentación: feedbackcpp.xlsx (11-12-2026), 73 comentarios del jefe para 72 personas, en el
  PDF individual ("Retroalimentación y plan de acción"). No trae plan de acción. Daniela García
  (Profesional de Planeación) tiene comentario pero no está en la evaluación (incapacidad).
- Encuesta de clima organizacional 2026: tablero estático en `frontend/clima-ccp/` (del zip
  clima-laboral-ccp-2026). En el dashboard de la CCP aparece el botón "Clima laboral 2026" (campo `extras`
  del cliente en `clients.js`); la página pide la sesión de la CCP (si no, va al login) y tiene un botón
  "← Dashboard" para volver. Sus datos se regeneran con el script de análisis de esa encuesta.
  Sección "Análisis" (primera del menú) con el informe del consultor
  (Informe_Clima_Organizacional_CCP_2026_v2_1.docx), insertada con `analisis_clima_ccp.py` entre los
  marcadores ANALISIS-INICIO / ANALISIS-FIN. La lista de afirmaciones con mayor acuerdo, que el Word dejó
  vacía, muestra las 5 fortalezas de los datos de la encuesta.
  Botón "⤓ PDF" en el menú (assets/js/pdf.js, html2canvas 1.4.1 + jsPDF 2.5.1 desde cdnjs): arma un PDF A4
  con la portada, todas las secciones (en el estado de pestañas y filtros que esté en pantalla) y el pie,
  sin partir párrafos ni tarjetas, siempre en tema claro. El "Detalle por encuesta" de Calidad de datos no
  se incluye (data-pdf="omitir"). Pesa unos 7 MB y tarda unos 15 segundos.
- Informe global: análisis de "Informe_Cliente_CCP_Desempeno_2026.docx" (11-12-2026) en `analisis_data.js`
  clave `ccp`, convertido con `analisis_ccp.py`. El Word calculaba la nota final con 40% ind. + 60% comp.;
  el cliente confirmó 60% ind. + 40% comp., así que se corrigieron las cifras que dependen de ella:
  promedio 94,7% → 95,2%; nota ≥95%: 63% → 69%; nota <85%: 11 (8%) → 9 (7%); Registros: 7 de 11 → 6 de 9
  (22% vs 4% → 19% vs 3%); recomendación 3: 10 → 9. Se completó la lista de competencias más bajas
  que el Word dejó vacía (pensamiento estratégico 86,9%, análisis de problemas 87,1%, enfoque a
  resultados 89,6%).

### Retroalimentación EDO (actualización 11-12-2026)
- Se sumó actions_edo.xlsx al plan de acción: 16 acciones nuevas (columnas corridas en esa exportación:
  ATT1 = acción, ATT3 = competencia, ATT4 = comportamiento). EDO queda con 69 acciones para 10 personas
  más. feedbackedo.xlsx es idéntico al LABEDOFEEDBACK anterior.

## PROSERVIS y AFFINE (un solo usuario: `proservis` / `proservis2026`)

Datos en `frontend/pt_data.js` (window.EVAL_PT), generados con `build_pt.py` desde `ptfinal.xlsx` (98 evaluados)
y los árboles `ARBOL_DE_EVALUACION2025 - PT 4` y `- AFFINE 2`. Logos: `assets/proservis-logo.png`,
`assets/affine-color-logo.png` y el combinado `assets/pt-logo.png`.

- Un solo cliente (`pt`) con selector **Ambas empresas / PROSERVIS / AFFINE** junto a los filtros del 9-Box y
  del dashboard (campo `empresas` en `clients.js`; la elección se guarda en la pestaña y cambia logo, color,
  nombre y datos). Cada informe individual lleva el logo y el nombre de la empresa de la persona.
- Sin indicadores: Competencias (6) y Valores (5), escala 1 a 4 (en % = nota ÷ 4).
- 9-Box: Desempeño = Competencias · Potencial = Valores, cortes 16 / 84. Nota final = 70% competencias +
  30% valores.
- Pesos por rol de cada persona según el árbol (columna %): 180° autoevaluación 20 · evaluador 80; 360°
  autoevaluación 30 · evaluador 50 · equipo 20 (con las variaciones que trae el árbol). Si a un rol le
  faltan calificaciones, su peso se reparte entre los que sí calificaron; si el árbol no trae el rol pero
  hay calificaciones, se usa el peso estándar del tipo.
- Empresa y área del árbol. Desde el 16-12-2026 se usan los árboles v2 (ARBOL_DE_EVALUACION2025 - PT 2 y
  - AFFINE 2, con la cédula real) y, para quien no esté en ellos, los anteriores. Cuando la plataforma trae
  el número de contrato en lugar de la cédula (11 personas: 10 de Affine y Darly Balanta), se cruza por
  nombre y en el programa, los informes y el Excel se muestra la cédula del árbol (CC); el código de la
  plataforma queda en ID_PLATAFORMA. Pamela Carreño (código 348358) no está en ningún árbol: el cliente dio su
  cédula 1118294713 y se ubica en Proservis · Selección y Contratación (la evalúa la Directora de Gestión
  Humana), 180° con Auto 20 · Evaluador 80 (diccionario MANUAL en build_pt.py).
- Incompletos (fuera del 9-Box, con el motivo en "sin evaluación completa" y en el informe global): quien
  no tiene autoevaluación, evaluación del jefe o, si el árbol la pide, la del equipo, en Competencias o en
  Valores (campo MOTIVO_INCOMPLETO). Al 11-12-2026 son 18: 9 sin autoevaluación, 8 sin jefe y Alexandra
  Perea Camacho sin ninguna calificación. Quedan 80 en el 9-Box.

## Cambios generales (11-12-2026)
- Tipografía de números: se cambió JetBrains Mono (su 0 punteado se confundía con 8) por Inter con cifras
  de ancho fijo (`font-variant-numeric: tabular-nums`) en el 9-Box, el dashboard y el login.
- Evaluaciones incompletas: siguen fuera del 9-Box, pero ahora muestran su resultado parcial (lo que sí
  calificaron) en el panel "sin evaluación completa" y en el listado del informe global.
- Excel del informe general: botón "Descargar Excel del informe" en el dashboard (`reporte_excel.js`, SheetJS
  0.18.5 desde cdnjs). Respeta los filtros y la empresa elegida. Hojas: Resumen (promedios, 9-Box y, si hay
  varias empresas, comparación por empresa) · Personas (estado, motivo, ejes, nota final, cuadrante, % por
  rol total y por dimensión, pesos efectivos) · Competencias por persona · Por competencia. Las personas con
  evaluación incompleta salen con sus resultados parciales.

## ARROW EXPLORATION (usuario `arrow` / `arrow2026`)

Datos en `frontend/arrow_data.js` (window.EVAL_ARROW), generados con `build_arrow.py` desde
`evaluacion_arrow.xlsx` (42 evaluados), `BBDD_COLABORADORES_EV._COMPETENCIAS` (áreas), `aroowfeedback.xlsx`
y `actionsfeedbackarrow.xlsx`. Logo `assets/arrow-logo.png`, color #0f4a5e.

- Competencias organizacionales (5) y de liderazgo (2), escala 1 a 4. Pesos: Auto 30 · Jefe 70; con
  colaboradores (3 personas) Auto 20 · Jefe 50 · Colaborador 30. Si falta un rol, se reparte su peso.
- Objetivos (estratégicos, tácticos u operacionales): calificación del jefe 0 a 100.
- Nota final = 50% objetivos + 50% competencias. 9-Box: Desempeño = Objetivos · Potencial = Competencias,
  cortes 16 / 84.
- Áreas de la base de colaboradores por identificación (42 de 42).
- James Anthony Stuart (Country Manager): nadie lo evalúa, así que su evaluación es completa con solo la
  autoevaluación; en objetivos lleva 100 simbólico para ubicarlo en el 9-Box (14-12-2026).
- Incompleto: Ricardo Arango (Líder Operaciones Geología), sin calificación de objetivos ni del jefe.
- Retroalimentación: 28 personas, 24 acciones del plan.
- Holman Orjuela quedó registrado en la plataforma como su propio JEFE: esas respuestas cuentan como su
  autoevaluación y su jefe es Ricardo Hurtado (objetivos 91,5 → 74,0; competencias 64,9 → 58,0; pasa de
  Pilar a Core). Regla general: si EVALUADOR = EVALUADO, es autoevaluación.
- Redondeo a un decimal "de calculadora" (0,05 sube), igual que ROUND de Oracle.
- Informe global: análisis de "Informe_ARROW_Evaluacion_Desempeno_2026.docx" (15-12-2026) en
  `analisis_data.js` clave `arrow`, con `analisis_arrow.py`. El Word se escribió antes de corregir a Holman
  Orjuela; se actualizaron las cifras afectadas (25 cambios, lista en el script): nota 82,2 → 81,9%;
  Pilar 13 → 12 y Core 16 → 17; HSEQ 72,2 → 71,1% (brecha 13,6 → 14,8 puntos); bajo 70%: 4 → 5; relación
  0,81 → 0,87; Desarrollo de personas 69,3 → 69,1%; gerentes 91,6 / 80,9 → 91,7 / 80,5; profesionales
  HSEQ 70,1 → 67,1%; talento clave 25 → 24, entre otras. Las tablas de 2 columnas del análisis ahora
  ajustan el texto largo en varias líneas.
- `resultado_por_persona_arrow.sql`: consulta Oracle que reproduce el resultado por persona (cambiar
  <ORIGEN_EVALUACION> por la tabla o vista de la evaluación).

### Búsqueda por nombre o cédula (16-12-2026, todos los clientes)
- Campo "Buscar nombre o cédula" junto a los filtros del 9-Box y del dashboard (función `coincideBusqueda`
  en `clients.js`: sin tildes ni mayúsculas, por partes del nombre o por cédula). Afecta el 9-Box, el
  dashboard, el informe global y el Excel. En "Reporte individual" hay otro buscador que filtra la lista;
  cada opción muestra la cédula.
