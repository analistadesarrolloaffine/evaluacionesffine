/* ════════════════════════════════════════════════════════════════════════════
   RESULTADO POR PERSONA · EVALUACIÓN ARROW (Oracle)
   Reproduce el cálculo del programa 9-Box (build_arrow.py), persona por persona.

   ANTES DE EJECUTAR: en el bloque "base" cambie  <ORIGEN_EVALUACION>  por la tabla,
   vista o subconsulta con la que exportan la evaluación (la que trae las columnas
   COMPETENCIA, NOMBRE_COMPETENCIA, COMPORTAMIENTO_DESC, CALIFICACION, EVALUADO,
   NOMBRE_EVALUADO, CARGO_EVALUADO, EVALUADOR, ROL, EVALUATION_DESCRIPTION).

   Reglas:
   - Competencias = ORGANIZACIONAL + LIDERAZGO, escala 1 a 4 (en % = nota / 4 × 100).
     Promedio de cada rol y luego ponderado:
       sin colaboradores  → Auto 30 · Jefe 70
       con colaboradores  → Auto 20 · Jefe 50 · Colaborador 30
     Si un rol no calificó, su peso se reparte entre los que sí (se divide por la suma de pesos).
   - Si la persona se calificó a sí misma con otro rol (p. ej. quedó como su propio JEFE),
     esas respuestas cuentan como AUTOEVALUACIÓN.
   - Objetivos = calificación del JEFE de 0 a 100 (tope 100). Si hay dos jefes se promedian
     por objetivo; luego promedio simple de los objetivos.
   - Country Manager (247607, sin jefe): 100 simbólico en objetivos.
   - Nota final = 50% objetivos + 50% competencias.
   - 9-Box: Desempeño = Objetivos · Potencial = Competencias. Bajo 0–16 · Medio 16,1–84 · Alto 84,1–100.
   ════════════════════════════════════════════════════════════════════════════ */
WITH base AS (
    SELECT TRIM(e.EVALUADO)                    AS evaluado,
           TRIM(e.NOMBRE_EVALUADO)             AS nombre,
           TRIM(e.CARGO_EVALUADO)              AS cargo,
           UPPER(TRIM(e.COMPETENCIA))          AS competencia,
           TRIM(e.NOMBRE_COMPETENCIA)          AS nombre_competencia,
           TRIM(e.COMPORTAMIENTO_DESC)         AS comportamiento,
           TO_NUMBER(e.CALIFICACION)           AS cal,
           CASE
             WHEN TRIM(e.EVALUADOR) = TRIM(e.EVALUADO)       THEN 'AUTO'
             WHEN UPPER(TRIM(e.ROL)) = 'AUTOEVALUACION'      THEN 'AUTO'
             WHEN UPPER(TRIM(e.ROL)) = 'JEFE'                THEN 'JEFE'
             WHEN UPPER(TRIM(e.ROL)) = 'COLABORADOR'         THEN 'COLAB'
           END                                 AS rol
    FROM   <ORIGEN_EVALUACION> e
    WHERE  e.EVALUATION_DESCRIPTION = 'EVALUACION ARROW'
),
personas AS (
    SELECT evaluado, MAX(nombre) AS nombre, MAX(cargo) AS cargo
    FROM   base
    GROUP  BY evaluado
),
/* promedio de cada rol en competencias (escala 1 a 4) */
comp_rol AS (
    SELECT evaluado,
           AVG(CASE WHEN rol = 'AUTO'  THEN cal END) AS prom_auto,
           AVG(CASE WHEN rol = 'JEFE'  THEN cal END) AS prom_jefe,
           AVG(CASE WHEN rol = 'COLAB' THEN cal END) AS prom_colab
    FROM   base
    WHERE  competencia IN ('ORGANIZACIONAL', 'LIDERAZGO')
      AND  cal IS NOT NULL
    GROUP  BY evaluado
),
pesos AS (
    SELECT c.*,
           CASE WHEN prom_auto  IS NULL THEN 0 WHEN prom_colab IS NOT NULL THEN 20 ELSE 30 END AS w_auto,
           CASE WHEN prom_jefe  IS NULL THEN 0 WHEN prom_colab IS NOT NULL THEN 50 ELSE 70 END AS w_jefe,
           CASE WHEN prom_colab IS NULL THEN 0 ELSE 30 END                                     AS w_colab
    FROM   comp_rol c
),
competencias AS (
    SELECT p.*,
           ( NVL(prom_auto, 0) * w_auto + NVL(prom_jefe, 0) * w_jefe + NVL(prom_colab, 0) * w_colab )
             / NULLIF(w_auto + w_jefe + w_colab, 0)                                            AS comp_escala
    FROM   pesos p
),
/* objetivos: promedio de los jefes por objetivo (tope 100) y luego promedio de objetivos */
obj_item AS (
    SELECT evaluado, comportamiento, AVG(LEAST(cal, 100)) AS cal
    FROM   base
    WHERE  competencia = 'OBJETIVOS' AND rol = 'JEFE' AND cal IS NOT NULL
    GROUP  BY evaluado, comportamiento
),
objetivos AS (
    SELECT evaluado, AVG(cal) AS obj_pct, COUNT(*) AS n_objetivos
    FROM   obj_item
    GROUP  BY evaluado
),
resultado AS (
    SELECT pe.evaluado,
           pe.nombre,
           pe.cargo,
           ROUND(c.prom_auto,  2)                                   AS auto_1a4,
           ROUND(c.prom_jefe,  2)                                   AS jefe_1a4,
           ROUND(c.prom_colab, 2)                                   AS colab_1a4,
           ROUND(c.prom_auto  / 4 * 100, 1)                         AS auto_pct,
           ROUND(c.prom_jefe  / 4 * 100, 1)                         AS jefe_pct,
           ROUND(c.prom_colab / 4 * 100, 1)                         AS colab_pct,
           ROUND(c.w_auto  * 100 / NULLIF(c.w_auto + c.w_jefe + c.w_colab, 0), 1) AS peso_auto,
           ROUND(c.w_jefe  * 100 / NULLIF(c.w_auto + c.w_jefe + c.w_colab, 0), 1) AS peso_jefe,
           ROUND(c.w_colab * 100 / NULLIF(c.w_auto + c.w_jefe + c.w_colab, 0), 1) AS peso_colab,
           ROUND(c.comp_escala, 2)                                  AS competencias_1a4,
           c.comp_escala / 4 * 100                                  AS comp_pct_exacto,
           CASE WHEN o.obj_pct IS NULL AND pe.evaluado = '247607'   -- Country Manager: 100 simbólico
                THEN 100 ELSE o.obj_pct END                         AS obj_pct_exacto,
           o.n_objetivos
    FROM   personas pe
    LEFT   JOIN competencias c ON c.evaluado = pe.evaluado
    LEFT   JOIN objetivos    o ON o.evaluado = pe.evaluado
)
SELECT evaluado,
       nombre,
       cargo,
       auto_1a4, jefe_1a4, colab_1a4,
       auto_pct, jefe_pct, colab_pct,
       peso_auto, peso_jefe, peso_colab,
       competencias_1a4,
       ROUND(comp_pct_exacto, 1)                                    AS competencias_pct,
       ROUND(obj_pct_exacto, 1)                                     AS objetivos_pct,
       n_objetivos,
       ROUND(0.5 * ROUND(obj_pct_exacto, 1) + 0.5 * ROUND(comp_pct_exacto, 1), 1) AS nota_final_pct,
       CASE WHEN obj_pct_exacto IS NULL OR comp_pct_exacto IS NULL THEN 'INCOMPLETA' ELSE 'COMPLETA' END AS estado,
       CASE
         WHEN obj_pct_exacto IS NULL OR comp_pct_exacto IS NULL THEN 'Fuera del 9-Box'
         ELSE
           CASE WHEN ROUND(comp_pct_exacto, 1) > 84 THEN
                  CASE WHEN ROUND(obj_pct_exacto, 1) > 84 THEN 'Estrella' WHEN ROUND(obj_pct_exacto, 1) > 16 THEN 'Potencial Alto' ELSE 'Enigma' END
                WHEN ROUND(comp_pct_exacto, 1) > 16 THEN
                  CASE WHEN ROUND(obj_pct_exacto, 1) > 84 THEN 'Pilar'    WHEN ROUND(obj_pct_exacto, 1) > 16 THEN 'Core'           ELSE 'Dilema' END
                ELSE
                  CASE WHEN ROUND(obj_pct_exacto, 1) > 84 THEN 'Experto'  WHEN ROUND(obj_pct_exacto, 1) > 16 THEN 'Bajo Desempeño' ELSE 'En Riesgo' END
           END
       END                                                          AS cuadrante_9box
FROM   resultado
ORDER  BY nombre;
