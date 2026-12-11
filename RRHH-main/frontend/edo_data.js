/**
 * Datos de evaluación LABORATORIOS EDO — generado por build_edo.py
 * Competencias: escala 1 a 4 (en % = nota / 4 × 100). Auto 40% · Jefe 60%.
 * Indicadores (eje X): calificación del jefe; notas 0–5 se leen sobre 5, el resto en %.
 *   Si el reporte no trae nota, se completa con INDICADORES_LAB_EDO_2026.xlsx (bloques con nombre).
 * NOTA_FINAL = 70% indicadores + 30% competencias.
 * COMPLETO = false → falta indicadores o competencias; no se ubica en el 9box.
 */
window.EVAL_EDO = {
 "empresa": "LABORATORIOS EDO",
 "medicion": "Evaluación de Desempeño 2026",
 "fuente": "Indicadores_Laboratorios_Edo_2026_con_cédula.xlsx · INDICADORES_EDO_GRUPO_3.xlsx · ULTIMODEOD.xlsx (reporte de la plataforma) · Mercadeo y Ventas 2026 v2 · INDICADORES_LAB_EDO_2026.xlsx · LABEDOFEEDBACK / FEEDBACKACTIONSEDO / actions_edo.xlsx",
 "reglas": {
  "comp_escala_max": 4,
  "dashboard_pct": true,
  "eje_x": {
   "nombre": "Indicadores",
   "corto": "Ind.",
   "campo_escala": null,
   "escala": null,
   "falta": "sin calificación de indicadores"
  },
  "eje_y": {
   "nombre": "Competencias",
   "corto": "Comp.",
   "campo_escala": "COMP_ESCALA",
   "escala": 4,
   "falta": "sin calificación de competencias"
  },
  "nota_texto": "70% ind. + 30% comp.",
  "nota_campo_escala": null,
  "likert": {
   "titulo": "Escala Likert",
   "niveles": [
    {
     "n": 1,
     "nombre": "Crítico",
     "rango": "0–59%",
     "hasta": 60,
     "color": "#b42335",
     "tip": "Prioritario"
    },
    {
     "n": 2,
     "nombre": "Regular",
     "rango": "60–79%",
     "hasta": 80,
     "color": "#c4566b",
     "tip": "En desarrollo"
    },
    {
     "n": 3,
     "nombre": "Bueno",
     "rango": "80–90%",
     "hasta": 90.0001,
     "color": "#5f7396",
     "tip": "En desarrollo"
    },
    {
     "n": 4,
     "nombre": "Sobresaliente",
     "rango": "91–100%",
     "hasta": 101,
     "color": "#1b2f5e",
     "tip": "Fortaleza"
    }
   ]
  },
  "roles": [
   "auto",
   "jefe"
  ]
 },
 "empleados": [
  {
   "CC": "10001316",
   "NOMBRE": "Wilson Saldaña Suta",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.3,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.58,
   "PUNTAJE_DESEMPENO": 82.0,
   "PUNTAJE_POTENCIAL": 89.6,
   "NOTA_FINAL": 84.3,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.82,
     "pct": 82.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.72,
     "pct": 72.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.92,
     "pct": 92.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.088,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.7
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.4
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1001032401",
   "NOMBRE": "Fabian Andres Roldan Vargas",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.63,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 90.8,
   "NOTA_FINAL": 94.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.47
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1004711055",
   "NOMBRE": "Karol Elizabeth Velasco Alban",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 96.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "Es una persona organizada, buen manejo de la documentación, receptiva a las instrucciones y retroalimentación.",
     "recomendaciones": "Manejar la calma en momentos de estrés.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1005785023",
   "NOMBRE": "Andres Felipe Cifuentes Bejarano",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.07,
   "PUNTAJE_DESEMPENO": 91.2,
   "PUNTAJE_POTENCIAL": 76.7,
   "NOTA_FINAL": 86.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 85.0,
     "pct": 85.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.13
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1005870832",
   "NOMBRE": "Isabela Londoño Gonzalez",
   "CARGO": "ZOOTECNISTA CONSULTOR",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.62,
   "PUNTAJE_DESEMPENO": 99.7,
   "PUNTAJE_POTENCIAL": 90.4,
   "NOTA_FINAL": 96.9,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Clientes en una base de datos",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Informes dron gestión zootecnistas",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Parametros bromatologicos",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cantidad de informes recibidos vs informes entregados",
     "calificacion": 0.98,
     "pct": 98.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Num vendedores asignados",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Calificación de vendedores",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Reporte visita diario",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "buen elemento",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1006009127",
   "NOMBRE": "Natalia Moreno Quejada",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.3,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 82.5,
   "NOTA_FINAL": 89.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.27
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1006017712",
   "NOMBRE": "Dahian Natalia Orozco Osorio",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 94.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "es proactiva, ayuda a mejorar el proceso y simplificarlo, propende a que sus actividades salgan bien y está atenta en las situaciones críticas para evitar retrasos o confusiones",
     "recomendaciones": "Mejorar el manejo de las emociones y el trabajo bajo estrés",
     "fecha": "2026-11-20",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Mejorar el proceso de abastecimiento",
       "accion": "Reunion con Kevin Rodriguez para la integración con siamotoolds el proceso de abastecimiento con SAP y ver la viabilidad del proyecto",
       "fecha": "2025-02-04"
      }
     ]
    }
   ]
  },
  {
   "CC": "1006053148",
   "NOMBRE": "Laura Sofia Mulato Cardenas",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": 85.0,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": 86.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 85.0,
     "pct": 85.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "propone actividades para mejorar el proceso,",
     "recomendaciones": "Resistencia al cambio, mejorar la comunicación con sus compañeros y gestionar el tiempo para la realización de las actividades asignadas",
     "fecha": "2026-11-20",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Mejorar el proceso de SST",
       "accion": "Reunión con Oscar Zabala para llevar los casos médicos en el software de Affine",
       "fecha": "2025-02-15"
      }
     ]
    }
   ]
  },
  {
   "CC": "1006326498",
   "NOMBRE": "Juan David Payoma Alzate",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 98.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 0.9999,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es una persona que es buen compañero, atento a su trabajo, tiene disponibilidad en momentos de trabajar horas adicionales cuando se requiere, cumplido en el tiempo laboral",
     "recomendaciones": "Mejorar la comunicación en el grupo cuando se  tomen decisiones, opinar de manera oportuna ya que en algunos momentos no estoy de acuerdo con decisiones que se toman en el momento",
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Compromiso organizacional",
       "objetivo": null,
       "accion": "Aumentar tu compromiso con tus responsabilidades \nOrganizar  su plan de actividades.\nDejar de decir mentiras",
       "fecha": "2024-11-01"
      },
      {
       "competencia": "Compromiso organizacional",
       "objetivo": null,
       "accion": "Capacitarce mas en el manejo de herramientas ofimaticas.",
       "fecha": "2024-11-30"
      },
      {
       "competencia": "Orientación a resultados con calidad",
       "objetivo": "Realiza bien su trabajo y facilita el de los demás para el logro de los objetivos de Calidad.",
       "accion": "*Mejorar la concentración para la revisión de pedidos y así garantizar despachos confiables a los clientes.",
       "fecha": "2027-01-30"
      },
      {
       "competencia": "Trabajo en equipo",
       "objetivo": "Apoya las decisiones de su equipo.",
       "accion": "*Tener mas confianza al tomar decisiones grupales y dar su punto de vista para así poder mejorar procesos.",
       "fecha": "2027-01-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1006359857",
   "NOMBRE": "Bryan Smith Morales Caballero",
   "CARGO": "ANALISTA DE DESARROLLO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": null,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 100.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1006441983",
   "NOMBRE": "Michael Andres Rodriguez Diaz",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.09,
   "COMP_JEFE": 3.04,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.06,
   "PUNTAJE_DESEMPENO": 92.3,
   "PUNTAJE_POTENCIAL": 76.5,
   "NOTA_FINAL": 87.6,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.01,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.02,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.77,
     "pct": 77.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.43,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.57
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.8
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "se debe acompañar mas en tiempo real",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1007468917",
   "NOMBRE": "Edinson David Omen Mayorga",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.42,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.37,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 84.2,
   "NOTA_FINAL": 91.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.47
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.27
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1010159900",
   "NOMBRE": "Luisa Fernanda Aguirre Murcia",
   "CARGO": "ANALISTA DE ASEGURAMIENTO",
   "AREA": "Aseguramiento de Calidad",
   "JEFE": "Daniela Pelaez Velez",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.5,
   "PUNTAJE_DESEMPENO": 89.2,
   "PUNTAJE_POTENCIAL": 87.5,
   "NOTA_FINAL": 88.7,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del programa de auditorías",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento de liberación de lotes en tiempo",
     "calificacion": 0.87,
     "pct": 87.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento de revisión y gestión de artes",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento de actualización documental",
     "calificacion": 0.8,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.53
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Daniela Pelaez Velez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1032249345",
   "NOMBRE": "Daniel Alexander Valencia Herazo",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 2.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.82,
   "PUNTAJE_DESEMPENO": 80.0,
   "PUNTAJE_POTENCIAL": 70.4,
   "NOTA_FINAL": 77.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.73
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.6
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "Funcionario con gran capacidad de superacion, ha cercido en la empresa y ha tenido sentido de pertenencia por la compañia. Se ha identificado los ultimos meses que ha bajado la guardia y parece distraido... debe volver a tomar la dinamica de antes",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": [
      {
       "competencia": "Capacidad de planificación",
       "objetivo": "Capacidad para determinar eficazmente metas y prioridades de su tarea, área o proyecto y\nespecificar las etapas, acciones, plazos y recursos requeridos para el logro de los objetivos.",
       "accion": "Generar mejoras en los procesos que impactan la gestión del área y generan reprocesos y de esta manera invertir el tiempo en otras cosas",
       "fecha": "2024-06-29"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Capacidad para idear soluciones nuevas y/o diferentes dirigidas a crear oportunidades de\ncrecimiento, resolver situaciones que se presentan en el proceso, la organización y/o el\nservicio, con el objeto de contribuir a la sostenibilidad de la organización.",
       "accion": "Implementar herramientas que faciliten el análisis financiero a nivel de compañía, negocio, cliente",
       "fecha": "2024-06-29"
      },
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "Capacidad para generar compromiso, asegurar una adecuada conducción de personas,\ndesarrollar el talento y lograr y mantener un clima organizacional armónico y desafiante.",
       "accion": "Mejorar la comunicación con las áreas y terceros, implementando  estrategias que permitan manejar una comunicación asertiva a todo nivel.",
       "fecha": "2024-07-27"
      }
     ]
    }
   ]
  },
  {
   "CC": "1036598221",
   "NOMBRE": "Andres Felipe Londoño Londoño",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 3.08,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.43,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 85.8,
   "NOTA_FINAL": 93.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "Funcionario muy sobresaliente el de mayor proyeccion de los promotores, dedicado, asertivo y muy comercial",
     "recomendaciones": null,
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Capacidad de planificación",
       "objetivo": "Mejorar la planificación de las actividades",
       "accion": "Realizar búsqueda de capacitaciones  referentes a capacidad de planificación, para el año 2025, se debe entregar propuesta en diciembre 2024",
       "fecha": "2024-12-16"
      }
     ]
    }
   ]
  },
  {
   "CC": "1039678760",
   "NOMBRE": "Maira Alejandra Lopez Florez",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.52,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.31,
   "PUNTAJE_DESEMPENO": 87.3,
   "PUNTAJE_POTENCIAL": 82.8,
   "NOTA_FINAL": 85.9,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.39,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.72,
     "pct": 72.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.78,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.23
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.13
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "debe trabajar mas en análisis de datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Identificar nuevas formas de trabajo con pro de la eficiencia y satisfacción del cliente",
       "accion": "Seguimiento a nivel nacional, de forma quincenal con las diferentes sucursales \nInvolucramiento en reuniones de casos médicos, procesos disciplinarios, selección a nivel nacional \nControl de activos quincenal para validar en conjunto con nómina que el personal si este laborando",
       "fecha": "2024-06-22"
      }
     ]
    }
   ]
  },
  {
   "CC": "1040802647",
   "NOMBRE": "Juan Diego Perez Aguirre",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.6,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 90.0,
   "NOTA_FINAL": 90.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "Funcionario de varios años en la empresa le gustan los retos, es aplicado y abierto al aprendizaje",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1057304732",
   "NOMBRE": "Lenis Carolina Osorio Galeano",
   "CARGO": "SERVICIOS GENERALES",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.25,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.65,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 91.2,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Administración",
     "objetivo": "Limpieza del área administrativa y cafetería.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Atención de la cafetería.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Atención cordial al personal interno y externo.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Aseo una vez a la semana a los baños de BPT",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.73
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Carolina se esfuerza para que todo el personal tenga oportunamente los uniformes de sus areas y lleva una muy buena realacion con sus clientes",
     "recomendaciones": "Los indicadores relacionados con la cafeteria no aplican a las labores de Carolina.. Le califique muy bien porque de lo contrario le hubies dado un mal promedio y ella es una muy buena trabajadora",
     "fecha": "2026-11-03",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Buscar herramientas para mejorar proceso envió pagos a proveedores y reintegros",
       "accion": "se realizar una reunión con sorttime para revisar el envió de los pagos de reintegros y con sap de los pagos a proveedores",
       "fecha": "2024-07-12"
      }
     ]
    }
   ]
  },
  {
   "CC": "1059450481",
   "NOMBRE": "Diego Fernando Ortiz Ortiz",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 97.6,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.73
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es una persona Respetuosa, tiene manejo de tolerancia a la presión, es buen compañero, apoya decisiones del grupo, buena presentación personal, puntualidad, comprometido con el área y la empresa, tiene iniciativa propia.",
     "recomendaciones": "Se requiere que exprese de manera más abierta de las  ideas o pensamientos hacia el grupo",
     "fecha": "2026-11-11",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "- Fortalecer estrategias para el desarrollo de innovación en el proceso",
       "accion": "- Capacitación en estrategias de innovación SST",
       "fecha": "2025-01-31"
      }
     ]
    }
   ]
  },
  {
   "CC": "1062306099",
   "NOMBRE": "Jhonnatan Fernando Villada Caviche",
   "CARGO": "ANALISTA DE NOMINA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Yuli Andrea Cardona Londoño",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 3.08,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.12,
   "PUNTAJE_DESEMPENO": 53.3,
   "PUNTAJE_POTENCIAL": 77.9,
   "NOTA_FINAL": 60.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Talento Humano",
     "objetivo": "OPORTUNA ENTREGA DE PROCESAMIENTO DE DATOS E INFORMACIÓN AL CLIENTE INTERNO Y A ENTIDADES.",
     "calificacion": 20.0,
     "pct": 20.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "NO TENER ERRORES EN LA LIQUIDACIÓN DE NÓMINA MENSUAL",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "TENER LAS CUENTAS DE NÓMINA QUE SEAN DE NATURALEZA CRÉDITO SALDAS, ASI MISMO LA DEPURACIÓN DE CARTERA POR TODO CONCEPTO",
     "calificacion": 50.0,
     "pct": 50.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.33
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Yuli Andrea Cardona Londoño",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Yuli Andrea Cardona Londoño",
     "cc_evaluador": "31306547",
     "rol": "Jefe",
     "aspectos": "Le hago especial reconocimiento a Jonnathan por su orientación al servicio, es un colaborador que muestra especial interés en ayudar cuando sus compañeros le comparten alguna necesidad de su rol, aporta positivamente al clima del área, en los aspectos a mejorar se retroalimenta a Jonnathan acerca de la imperiosa necesidad de cumplir con los tiempos y compromisos establecidos, debemos continuar trabajando en el resultado con calidad y en la organización de las actividades para cumplir con las necesidades y expectativas de nuestro cliente interno.",
     "recomendaciones": "Se solicita a Jonnathan el cumplimiento en la entrega de las liquidaciones de contrato de forma inmediata, resaltando que no contamos con plazo establecido formalmente para su pago.",
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Orientación a resultados con calidad",
       "objetivo": "Realiza bien su trabajo y facilita el de los demás para el logro de los objetivos de Calidad.",
       "accion": "Jonnathan debe fortalecer la organización de sus actividades para cumplir con los compromisos adquiridos de entrega de cierre a contabilidad y documentos a tesorería para pago, así como en general entregar de acuerdo a fechas establecidas los requerimientos.",
       "fecha": "2027-01-12"
      }
     ]
    }
   ]
  },
  {
   "CC": "1067460840",
   "NOMBRE": "Jaqueline Aponza Sandoval",
   "CARGO": "SERVICIOS GENERALES Y LAVANDERIA",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 3.0,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 75.0,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1067884896",
   "NOMBRE": "Carlos Alfonso Hernandez Montiel",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 1.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.62,
   "PUNTAJE_DESEMPENO": 73.3,
   "PUNTAJE_POTENCIAL": 65.4,
   "NOTA_FINAL": 70.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 70.0,
     "pct": 70.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 70.0,
     "pct": 70.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "promotor que ha tenido diferentes dificultades desde situaciones que dejan duda sobre su honestidad, además no es responsable con las tareas asignadas. Tiene una cualidad y es que hace bien su funcion de cara al cliente",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1075213042",
   "NOMBRE": "Breynner Fabian Gomez Falla",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.42,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.37,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 84.2,
   "NOTA_FINAL": 93.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.91,
     "pct": 91.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.99,
     "pct": 99.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 1.05,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.088,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no analiza datos, pero es muy cumplidor",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1075236222",
   "NOMBRE": "Jose Angel Lasso Ramos",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.4,
   "PUNTAJE_DESEMPENO": 79.3,
   "PUNTAJE_POTENCIAL": 85.0,
   "NOTA_FINAL": 81.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.88,
     "pct": 88.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.658,
     "pct": 65.8
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.84,
     "pct": 84.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.101,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.3
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.2
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no recibimos retroalimentación de sus gestión",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1075292285",
   "NOMBRE": "Jefferson Arturo Figueroa Herrera",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.3,
   "PUNTAJE_DESEMPENO": 82.2,
   "PUNTAJE_POTENCIAL": 82.5,
   "NOTA_FINAL": 82.3,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 0.643,
     "pct": 64.3
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.13,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.91,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.47
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.93
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no analiza datos, necesita mas acompañamiento en tiempo real",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1081414388",
   "NOMBRE": "Victor Fernando Losada Alvira",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 95.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "Funcionario muy aplicado y disciplinado, respetuoso y enfocado en el logro. Debe mejorar su capacidad de relacionamiento con otros , de cara al cliente es muy bueno",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Mejorar el proceso de revisión de lo requisitos del personal",
       "accion": "Implementar una plantilla que me genere un mejor seguimiento al proceso",
       "fecha": "2024-06-03"
      }
     ]
    }
   ]
  },
  {
   "CC": "1082692657",
   "NOMBRE": "Neisy Irene Carvajal Caicedo",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Edwar Andres Alzate Suarez, Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.4,
   "PUNTAJE_DESEMPENO": 91.2,
   "PUNTAJE_POTENCIAL": 85.0,
   "NOTA_FINAL": 89.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 85.0,
     "pct": 85.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Edwar Andres Alzate Suarez, Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1085279759",
   "NOMBRE": "Diana Alejandra Garcia Salazar",
   "CARGO": "AUXILIAR DE CRÉDITO Y CARTERA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Luz Mariela Florez Idarraga",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 48.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 63.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Cartera",
     "objetivo": "Indicador de mora mayor a 30 dias. (Cartera en mora >30/Cartera total) * 100%",
     "calificacion": 2.9,
     "pct": 58.0
    },
    {
     "grupo": "Cartera",
     "objetivo": "Tiempo de respuesta para la aprobacion de pedidos menor a 3 horas (Nro pedido con respuesta <2 horas/nro de pedidos total periodo) * 100%",
     "calificacion": 0.0,
     "pct": 0.0
    },
    {
     "grupo": "Cartera",
     "objetivo": "Tiempo de registro para las pagos del dia anterior menor a 4 horas",
     "calificacion": 0.0,
     "pct": 0.0
    },
    {
     "grupo": "Cartera",
     "objetivo": "Indicador de seguimiento de cartera. (# de clientes en mora >=10 días de vecido con gestión / # de clientes en mora >= 10 día del período ) * 90% Se mi teniendo en cuenta la actividad registrada en el módulo de gestión de cartera",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Cartera",
     "objetivo": "Cumplir con el recaudo de la cartera nacional según los vencimientos del mes. (Recaudo real / Proyección de recaudo) * 100%",
     "calificacion": 92.0,
     "pct": 92.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Luz Mariela Florez Idarraga",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1086298678",
   "NOMBRE": "Yohana Nodier Cando Guerrero",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": 93.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Yohana es una persona muy colaboradora y cumple a cabalidad con las normas e instrucciones relacionadas con su trabajo y las BPM. Asume responsabilidades superiores a su cargo lo cual puede ser una opcion para asignarle funciones de lider de linea",
     "recomendaciones": null,
     "fecha": "2026-11-13",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1089541831",
   "NOMBRE": "Jair Eliseo Sinisterra Cuero",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 98.7,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es un colaborador respetuoso, responsable, trabajo en equipo, comprometido con el área , disponibilidad de tiempo ,trabajo bajo presión",
     "recomendaciones": "Se requiere mejorar la letra, ser mas puntual en el horario de entrada, expresar con más confianza a los compañeros sus puntos de vista.",
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Orientación a resultados con calidad",
       "objetivo": "Realiza bien su trabajo y facilita el de los demás para el logro de los objetivos de Calidad.",
       "accion": "*Tener mayor concentración para el alistamiento de pedidos y así garantizar despachos confiables a los clientes.",
       "fecha": "2027-01-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1092340180",
   "NOMBRE": "Edith Johanna Mora Contreras",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.13,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.08,
   "PUNTAJE_DESEMPENO": 79.2,
   "PUNTAJE_POTENCIAL": 77.0,
   "NOTA_FINAL": 78.5,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.635,
     "pct": 63.5
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.79,
     "pct": 79.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.68,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.63
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.87
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "debe trabajar mas en análisis de datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Visibilizar la acciones de mejora realizadas en el proceso",
       "accion": "Gestionar espacio a nivel nacional para entrega de mejora en gestión documental del proceso de terminaciones \nMayor presencia con los clientes en actividades de bienestar \nRevisar posibilidad de generar envío de correo desde sorttime",
       "fecha": "2024-06-22"
      }
     ]
    }
   ]
  },
  {
   "CC": "1098628868",
   "NOMBRE": "Jairo Rueda Perez",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 2.83,
   "COMP_JEFE": 2.65,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.72,
   "PUNTAJE_DESEMPENO": 57.6,
   "PUNTAJE_POTENCIAL": 68.0,
   "NOTA_FINAL": 60.7,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.8,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.358,
     "pct": 35.8
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.57,
     "pct": 57.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.15,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.1
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.5
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.47
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.33
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "aun no se acomoda a la forma de trabajar en Edo comercial",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1100396694",
   "NOMBRE": "Camilo Andres Gale Pineda",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.52,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.31,
   "PUNTAJE_DESEMPENO": 87.3,
   "PUNTAJE_POTENCIAL": 82.8,
   "NOTA_FINAL": 85.9,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.03,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.69,
     "pct": 69.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.93,
     "pct": 93.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.11,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.5
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.0
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "le falta un poco en análisis de datos y programar su agenda",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Visibilizar la labor realizada con los clientes en la sucursal",
       "accion": "Presentar regularmente informes de gestión con los clientes con el fin de visibilizar la labor que realiza con las entidades aliadas \nGenerar alertas con los clientes de la región",
       "fecha": "2024-06-19"
      }
     ]
    }
   ]
  },
  {
   "CC": "1106513086",
   "NOMBRE": "Juan Jose Gomez Bravo",
   "CARGO": "ASISTENTE DE TI",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.62,
   "PUNTAJE_DESEMPENO": 86.0,
   "PUNTAJE_POTENCIAL": 90.4,
   "NOTA_FINAL": 87.3,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Número de casos de soporte creados en el mes vs Número de casos cerrados en el mes de acuerdo con la prioridad",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Número de casos de soporte creados a outsourcings en el mes vs Número de casos cerrados en el mes de acuerdo con la prioridad",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de implementación de proyectos",
     "calificacion": 0.7,
     "pct": 70.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del programa de implementación de capacitaciónes",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Funcionamiento de los controles de seguridad de la información definidos",
     "calificacion": 0.7,
     "pct": 70.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.67
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.67
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Juan José presenta un desempeño favorable en el desarrollo de sus funciones. Tiene retos relevantes relacionado con el seguimiento y gestión de casos de soporte de usuario, proveedores, seguridad de contraseñas y proyectos. Se debe involucrar mas activamente en el soporte de SAP: actualización de vendedores, creación de items, reportes, configuración de parámetros. Enero/27.",
     "recomendaciones": "Se deben realizar cronogramas anuales de pruebas y simulacros relacionados con seguridad de la información, además de las corresondientes capacitaciones.",
     "fecha": "2026-11-23",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "DESARROLLAR HABILIDADES PROPOSITIVAS EN SU LABOR",
       "accion": "generar  ideas y / o estrategias   para resolver situaciones que se presentan en el proceso, ser mas propositiva",
       "fecha": "2025-03-28"
      }
     ]
    }
   ]
  },
  {
   "CC": "1107512126",
   "NOMBRE": "Carlos Alberto Jimenez Ramos",
   "CARGO": "LÍDER DE LÍNEAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.45,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 86.2,
   "NOTA_FINAL": 94.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Excelente trabajador con compromiso y disciplina. Respeta las operaciones y a sus compañeros . Apoya siempre que se le requiere",
     "recomendaciones": "Aspectos por mejorar : Trabajar con mas conviccion las ideas que propone para que se ejecuten,  siempre son muy buenas, sinembargo el volumen de trabajo que nos agobia,  no nos permite a veces escucharlos y ejecutar sus propuestas",
     "fecha": "2026-10-29",
     "acciones": [
      {
       "competencia": "Flexibilidad y adaptación",
       "objetivo": "Mejorar la seguridad en situaciones cambiantes que se presentan respecto al cierre de los procesos de nómina",
       "accion": "capacitación sobre temas de retención en la fuente-fondo de solidaridad",
       "fecha": "2024-06-30"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "generar oportunidades de mejora",
       "accion": "Identificar mejoras en el proceso que disminuyan reprocesos y generen beneficio para al compañía",
       "fecha": "2024-06-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1107838086",
   "NOMBRE": "Sebastian Vargas Muñoz",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 99.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS: DISPOSICION POSITIVA Y ACTIVA EN SUS ACTIVIDADES ASIGNADAS, PROPONE ACTVIDADES DE MEJORA PARA SUS ACTIVIDADES.",
     "recomendaciones": "ASPECTOS MEJORAR: APRENDER A MANEJAR LAS SITUACIONES DE ESTRES Y APLICAR MEJOR EL PROCEDIMIENTO DE MANEJO DE CARGAS",
     "fecha": "2026-10-31",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1109187745",
   "NOMBRE": "Kevin Mauricio Osorio Blandon",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.57,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 89.2,
   "NOTA_FINAL": 89.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.53
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS:  ESCUCHA Y REALIZA LAS ACTIVIDADES SEGUN LO ENCOMENDADO, CUMPLE CON BUENAS PRACTICAS DE DOCUMENTACIÓN. APRENDE RAPIDO Y TIENE BUENA DISPOSICION PARA COLABORAR CON SUS COMPAÑEROS",
     "recomendaciones": "ASPECTOS POR MEJORAR:  SE ESPERA DE EL QUE MEJORE LA PROACTIVIDAD EN SUS ACTIVIDADES.",
     "fecha": "2026-10-31",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1109541280",
   "NOMBRE": "Laura Serrano Arroyo",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.33,
   "COMP_JEFE": 3.42,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.38,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 84.6,
   "NOTA_FINAL": 88.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.67
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.53
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "fortalezas: proactividad, apoyo en las actividades, planeación, organización",
     "recomendaciones": "El trato con los demás, trabajo en equipo y acato de las intrucciones dadas",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1110176193",
   "NOMBRE": "Diego Fernando Culma Tique",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.57,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 89.2,
   "NOTA_FINAL": 89.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.47
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "su fortaleza mantiene un buen uso de las normas BPM, es analitico ante sus resultados, tiene una buena disposición para ayudar cuando se le solicita",
     "recomendaciones": "mejorar la proactividad, el trabajo en equipo, manejo del tiempo cuando realiza los análisis fisicoquímicos del equipo del agua",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1110585021",
   "NOMBRE": "Cristhian Mateo Torres Garcia",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.3,
   "COMP_JEFE": 3.09,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.17,
   "PUNTAJE_DESEMPENO": 88.3,
   "PUNTAJE_POTENCIAL": 79.3,
   "NOTA_FINAL": 85.6,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.75,
     "pct": 75.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.118,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.07
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.93
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.67
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.47
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "debe trabajar en agendar mejor y analizar datos",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Revisar nuevos métodos de trabajo dentro del rol con el fin de generar valor y optimizar tiempo",
       "accion": "Identificar actividades diarias que requieren intervención con el fin de generar valor y proponer la mejora",
       "fecha": "2024-06-19"
      }
     ]
    }
   ]
  },
  {
   "CC": "1111541353",
   "NOMBRE": "Kevin Stiven Martinez Zuluaga",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.53,
   "PUNTAJE_DESEMPENO": 85.0,
   "PUNTAJE_POTENCIAL": 88.3,
   "NOTA_FINAL": 86.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 85.0,
     "pct": 85.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.53
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS: TIENE UN BUEN DESEMPEÑO DE TRABAJO EN EQUIPO, DISPOSICION CON LAS ACTIVIDADES QUE SE LE ASIGNA, SE ESFUERZA POR TENER UNA MEJORA CONTINUA",
     "recomendaciones": "ASPECTOS POR MEJORAR: CUMPLIMIENTO DE BPD, COMUNICACION ASERTIVA CON SUS PARES Y FINALIZAR LAS INSPECCIONES ASIGNADA Y MEJORAR EL ORDEN EN SU PUESTO DE TRABAJO",
     "fecha": "2026-10-31",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1112493761",
   "NOMBRE": "Kevin Angel Devia Astudillo",
   "CARGO": "OPERARIO DE REVISION OPTICA",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Edwar Andres Alzate Suarez, Margarita Sanchez Lopez",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 3.42,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.52,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 87.9,
   "NOTA_FINAL": 92.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.73
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.33
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Edwar Andres Alzate Suarez, Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Sugiero que Kevin sea tenido en cuenta para asignarle la responsabilidad del area de revision Optica para que responda por la operacion de ese proceso",
     "recomendaciones": "Aspectos por mejorar en el area : Tabla de tiempos de inspeccion por producto y por presentacion",
     "fecha": "2026-11-13",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1113621645",
   "NOMBRE": "Julian Andres Rodas Ibarra",
   "CARGO": "COORDINADOR SST",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Yuli Andrea Cardona Londoño",
   "COMP_AUTO": 3.42,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.47,
   "PUNTAJE_DESEMPENO": 85.0,
   "PUNTAJE_POTENCIAL": 86.7,
   "NOTA_FINAL": 85.5,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Cumplimiento de plan de trabajo del sistema de seguridad y salud en el trabajo",
     "calificacion": 0.85,
     "pct": 85.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.53
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.2
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Yuli Andrea Cardona Londoño",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Yuli Andrea Cardona Londoño",
     "cc_evaluador": "31306547",
     "rol": "Jefe",
     "aspectos": "Resalto en Julian su disposición para tomar en cuenta recomendaciones y aportes para mejorar el área, aporta positivamente al clima organizacional, esta en proceso de  formar parte de un equipo, conocer que puede recibir y brindar apoyo al área de gestión humana, se recomienda especial atención en el cumplimiento del plan de trabajo mensual, hacer seguimiento a los casos médicos con incapacidades prolongadas (visitas de campo), estar más presente con los trabajadores para observar situaciones que puedan afectar su salud,",
     "recomendaciones": "Se retroalimenta a Julian acerca de la hora de llegada a trabajar, debe cumplir con el horario laboral, por responsabilidad y por salud mental y física, la hora de salida debe tambien cumplirse y realizar las funciones y actividades dentro de la jornada laboral.",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1113624061",
   "NOMBRE": "Diego Mauricio Ordoñez Salazar",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.97,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 99.2,
   "NOTA_FINAL": 98.8,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.87
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es una persona que se destaca por su compañerismo, buen liderazgo y manejo de grupo, disposición cuando se requiere dar apoyo al supervisor, excelente manejo en momentos de presión, cumple los horarios laborales, cumple con las normas establecidas, buena presentación personal.",
     "recomendaciones": "Mejorar el auto control en las emociones del día a día",
     "fecha": "2026-11-09",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1113668371-1",
   "NOMBRE": "Julieth Alexandra Meneses Londono",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.42,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.62,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 90.4,
   "NOTA_FINAL": 93.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.73
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1113670626",
   "NOMBRE": "Natalia Espinosa Valencia",
   "CARGO": "ANALISTA DE DIRECCIÓN CIENTIFICA",
   "AREA": "Dirección Científica",
   "JEFE": "Juan David Morales Marquez",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 98.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Dirección científica",
     "objetivo": "Número de búsquedas bibliográficas solicitadas vs realizadas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Dirección científica",
     "objetivo": "Número de pruebas de campo en curso vs pruebas de campo con información actualizada",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Dirección científica",
     "objetivo": "Número de informes de farmacovigilancia a presentar por periodo vs informes realizados",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.33
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.33
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Juan David Morales Marquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Juan David Morales Marquez",
     "cc_evaluador": "75081040",
     "rol": "Jefe",
     "aspectos": "Natalia es una persona comprometida con su trabajo, todo el tiempo tiene la disposición necesaria para hacer el trabajo, es propositiva y eficiente.",
     "recomendaciones": null,
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1114839030",
   "NOMBRE": "Adriana Marcela Naranjo Chamorro",
   "CARGO": "ASISTENTE DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.42,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.65,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 91.2,
   "NOTA_FINAL": 95.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de Informes de resultados de Análisis fisicoquímicos, Microbiológicos, biológicos registrados en el consecutivo",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de pruebas de Endotoxinas de agua para producto terminado",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de pruebas de Endotoxinas de agua para inyectable realizadas",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS: TIENE UNA ACTITUD PROACTIVA CUANDO SE EFRENTA A SITUACIÓN PARA RESOLVER. ES ANALITICA Y POSEE ATENCIÓN AL DETALLE. SE LE FACILITA TRASMITIR EL CONOCIMIENTO A OTROS.",
     "recomendaciones": "ASPECTOS POR MEJORAR: BRINDAR Y MEJORAR EL SEGUIMIENTO DE LAS ACTIVIDADES QUE EJERCE COMO APOYO, EN CUANTO A LA RESOLUCIÓN DE PROBLEMAS Y DE SUPLENCIAS",
     "fecha": "2026-10-31",
     "acciones": [
      {
       "competencia": "Orientación al servicio",
       "objetivo": "Conocer la percepción general del proceso de incapacidades con los actores involucrados",
       "accion": "Mejorar la forma de expresarse con los compañeros de trabajo que intervienen en el proceso (clientes internos). Se realizará un sondeo con las partes involucradas para medir los avances",
       "fecha": "2024-06-15"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Mejora del proceso",
       "accion": "Identificar reprocesos o aspectos por mejorar en el proceso de incapacidades y proponer 2 ideas para contribuir a la mejora",
       "fecha": "2024-06-15"
      }
     ]
    }
   ]
  },
  {
   "CC": "1116208144",
   "NOMBRE": "Dainer Alexis Perez Lopez",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 2.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.02,
   "PUNTAJE_DESEMPENO": 91.8,
   "PUNTAJE_POTENCIAL": 75.4,
   "NOTA_FINAL": 86.9,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 0.917,
     "pct": 91.7
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.92,
     "pct": 92.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.45,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.2
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.87
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no analiza datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1116920853",
   "NOMBRE": "Libardo Diaz Meneses",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.1,
   "PUNTAJE_DESEMPENO": 73.3,
   "PUNTAJE_POTENCIAL": 77.6,
   "NOTA_FINAL": 74.6,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.06,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.5,
     "pct": 50.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.7,
     "pct": 70.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.095,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.3
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.9
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "falta agendar ms ganaderos y revisar datos",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1116922839",
   "NOMBRE": "Jeyson Andres Cuellar Acuña",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 2.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": 88.5,
   "PUNTAJE_POTENCIAL": 81.2,
   "NOTA_FINAL": 86.3,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 1.198,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.769,
     "pct": 76.9
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.0799999999999998,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "aun no se acomoda a edo por lo poco que lleva con nosotros, pero va bien",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1117497223",
   "NOMBRE": "Leidy Johanna Mavesoy Riaño",
   "CARGO": "AUXILIAR DE GESTION HUMANA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Yuli Andrea Cardona Londoño",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.62,
   "PUNTAJE_DESEMPENO": 97.3,
   "PUNTAJE_POTENCIAL": 90.4,
   "NOTA_FINAL": 95.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Talento Humano",
     "objetivo": "Promesa de servicio en tiempo justo (solicitudes del personal)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "Asegurar las afiliaciones al sistema de seguridad social (todas)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "Elaboración de contratos sin errores",
     "calificacion": 92.0,
     "pct": 92.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.67
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Yuli Andrea Cardona Londoño",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Yuli Andrea Cardona Londoño",
     "cc_evaluador": "31306547",
     "rol": "Jefe",
     "aspectos": "Se le reconoce a Leydi, que es una colaboradora orientada al servicio, que contribuye de forma positiva al clima organizacional, con una disposición siempre a trabajar por el bienestar de los trabajadores, como oportunidad de mejora, se le menciona que debe continuar trabajando en sus resultados bajo presión,  seguir trabajando en su autoconfianza, porque tiene potencial para desarrollar el cargo.",
     "recomendaciones": "Leydi es ordenada en sus actividades, sin embargo, debe llevar los indicadores de su rol mes a mes, para identificar brechas y establecer planes de acción oportunos",
     "fecha": "2026-11-11",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1117515546",
   "NOMBRE": "Ivan Dario Olmos Diaz",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.87,
   "COMP_JEFE": 3.52,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.66,
   "PUNTAJE_DESEMPENO": 79.6,
   "PUNTAJE_POTENCIAL": 91.5,
   "NOTA_FINAL": 83.2,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.05,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.647,
     "pct": 64.7
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.74,
     "pct": 74.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.092,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.7
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.4
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.33
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "buen trabjador",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1118289681",
   "NOMBRE": "Wilmer Alberto Noreña Prado",
   "CARGO": "ANALISTA DE METODOLOGIAS",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 95.4,
   "NOTA_FINAL": 93.4,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "% Cumplimiento del plan maestro de validaciones de metodologías",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "Proyectos metodológicos",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "Cumplimiento documentación técnica",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "Calidad de documentación técnica",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "% de mejoramiento en las metodologías actuales",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "% Capacitaciones",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores 2026 (enviados por Gestión Humana)",
     "objetivo": "Oportunidad revisión de reportes (actividad no realizada)",
     "calificacion": null,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.47
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS: ES PROACTIVO EN BUSCA DE SOLUCIONES PARA MEJORAR LAS METODOLOGIAS ANALITICAS, ES UNA PERSONA INCONDICIONAL Y APOYA A SUS COMPAÑERAS, POSEE LA DISPOSICIÓN A CAPACITAR Y COLABORAR. POSEE UNA EXPERIENCIA TECNICA IMPORTANTE",
     "recomendaciones": "ASPECTOS MEJORAR. EL ORDEN AL MOMENTO DE REALIZAR LOS ANALISIS Y LOS REPORTES DE RESULTADOS, CUMPLIR CON LAS BPD, EN CUANTO AL DILIGENCIAMIENTO DE LAS BITACORAS DEL LAB FQ, MEJORAR LOS TIEMPOS EN QUE REALIZA LOS ANALISIS ASIGNADOS",
     "fecha": "2026-10-31",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1118291226",
   "NOMBRE": "Leidy Johanna Herrera Mendoza",
   "CARGO": "RECEPCION",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Laura Camila Bejarano Valencia",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 2.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.57,
   "PUNTAJE_DESEMPENO": 81.2,
   "PUNTAJE_POTENCIAL": 64.2,
   "NOTA_FINAL": 76.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Mantener un excelente servicio a los clientes internos y externos.",
     "calificacion": 0.25,
     "pct": 25.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Mantener los insumos necesarios para el normal desarrollo de las actividades de las diferentes áreas administrativas",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Garantizar la recepción y oportuna entrega de correspondencia a las diferentes áreas",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Los servicios de internet, telefonía, computadores e impresoras deben encontrarse en correcto funcionamiento diario, en caso de falla, se debe detectar y solución inmediata",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 2.93
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.67
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.53
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Laura Camila Bejarano Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Laura Camila Bejarano Valencia",
     "cc_evaluador": "1144208833",
     "rol": "Jefe",
     "aspectos": "Se retroalimenta a Leydi acerca del servicio al área de cartera, donde su cliente interno manifiesta que no se realizo el informe diario de cartera de manera eficiente, hubo que insistir mucho a Leydi acerca del apoyo que debia brindar.",
     "recomendaciones": "Se retroalimenta a Leydi acerca de lo ocurrido con el almuerzo de la doctora Margarita (donde se cobro el almuerzo para ella por error), se aclara que siempre que se presente una reunión en horario de almuerzo debe solicitarse almuerzo para todos los asistentes a la reunión, si existe una reunión o capacitación en otro horario debe preverse  el refrigerio para la reunión o capacitación.\nSe retroalimenta a Leydi acerca de lo ocurrido con la solicitud de elaboración de orden de compra para los juguetes de Alkosto, donde no se elaboró y no se informo oportunamente a su jefe directo Laura Bejarano que esta actividad no se habia realizado,  se recomienda organización y planificación en las tareas.\nSe retroalimenta a Leydi acerca de lo ocurrido con SAP donde Leydi manifesto a su jefe durante su período de descanso que no tenia usuario SAP vigente, no hace seguimiento a tareas.",
     "fecha": "2026-11-17",
     "acciones": [
      {
       "competencia": "Orientación al cliente",
       "objetivo": "Cumple con las expectativas de los clientes internos, externos y/o proveedores.",
       "accion": "Solicitar nuevamente capacitación con cartera, reinducción, para entregar resultados con calidad,  Leydi se compromete a actuar con proactividad frente a las necesidades y actividades de su rol, a ir más allá. Verificar las reuniones o capacitaciones antes de su ocurrencia para garantizar el confort en las mismas.",
       "fecha": "2026-12-01"
      },
      {
       "competencia": "Pensamiento analítico",
       "objetivo": "Emite datos e información de gestión para el seguimiento de los resultados del área.",
       "accion": "Entregar la información oportuna y completa acerca de las actividades fallidas a su jefe directo para buscar soluciones oportunas.",
       "fecha": "2026-12-01"
      },
      {
       "competencia": "Orientación a resultados con calidad",
       "objetivo": "Realiza bien su trabajo y facilita el de los demás para el logro de los objetivos de Calidad.",
       "accion": "Verificar si puedo utilizar una inteligencia artificial para la planificación y organización de mis funciones, en caso de no poder Leydi asume el compromiso de llevarlo en excel",
       "fecha": "2026-12-01"
      }
     ]
    }
   ]
  },
  {
   "CC": "1118291475",
   "NOMBRE": "Jensy Cristina Muñoz Beltran",
   "CARGO": "AUXILIAR DE ARCHIVO",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.87,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.7,
   "NOTA_FINAL": 99.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Cumplimiento programación de inspecciones archivo físico",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Cumplimiento programación de fumigaciones archivo físico",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Avance en los programas de archivo y gestion documental.",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1118292199",
   "NOMBRE": "Benjamin Oviedo Hurtado",
   "CARGO": "OPERARIO DE BODEGA DE MATERIALES Y MATERIAS PRIMAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Keler Stiven Rebolledo Villa",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.58,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 89.6,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.53
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Keler Stiven Rebolledo Villa",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1118293368",
   "NOMBRE": "Jose Ricardo Daza Candamil",
   "CARGO": "LÍDER DE LÍNEAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 96.2,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 95.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1118296392",
   "NOMBRE": "Yodi Andrea Gomez Calapsu",
   "CARGO": "ASISTENTE DE COMPRAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.3,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 82.5,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Andrea es una persona muy colaboradora y comprometida con los proceos y proyectos que se le entregan para ejecutar. Se preocupa por entender y realizar los proyectos con entusiasmo y responsabilidad",
     "recomendaciones": "Aspectos por mejorar , procurar el mejor ambiente laboral, tratando de comprender a los demas miembros del equipo.",
     "fecha": "2026-10-28",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1118299228",
   "NOMBRE": "Dolly Vanessa Medina Castrillon",
   "CARGO": "OPERARIO DE BODEGA DE MATERIALES Y MATERIAS PRIMAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Keler Stiven Rebolledo Villa",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.08,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 81.2,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.47
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.33
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.27
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 2.93
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Keler Stiven Rebolledo Villa",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1118300371",
   "NOMBRE": "Ingrid Johana Castillo Morales",
   "CARGO": "SUPERVISOR DE PROCESO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 91.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento a diario de los registros de verificación en los documentos establecidos de fabricación.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento de la producción programada.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Ingrid siempre muestra actitudes y aptitudes e mejora como lider y como responsable de su area. Valoro mucho la seguridad que ha venido adquriendo frente a su equipo y su proceso",
     "recomendaciones": "Solicito para ella brindarle la oportunidad de curso indivual de crecimiento para que ella se siga convenciendo de sus fortalezas",
     "fecha": "2026-11-13",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1118306239",
   "NOMBRE": "Keler Stiven Rebolledo Villa",
   "CARGO": "ASISTENTE DE PRODUCCIÓN",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.68,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 92.1,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.53
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.33
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Keler es una persona muy responsable y comprometida y respetuosa con quien se puede llevar a cabo los procesos y proyectos de forma armonica y eficiente. Mantiene al dia la informacion relacionada con la operacion. Maneja adecuada y responsablemente las plataformas que se le han entregado para su gestion.",
     "recomendaciones": "Aspectos por mejorar, ejercer un liderazgo mas activo frente a los colaboradores especialmente en la exigenia del estudio y aplicacion de los procedimientos que les aplican y en la actualizacion documental",
     "fecha": "2026-10-28",
     "acciones": [
      {
       "competencia": "Pensamiento analítico",
       "objetivo": "Establece fechas de seguimiento, teniendo en cuenta los plazos finales.",
       "accion": "Elaborar matriz de cumplimiento de actividades con informe ejecutivo",
       "fecha": "2027-01-28"
      }
     ]
    }
   ]
  },
  {
   "CC": "1118306960",
   "NOMBRE": "Edwar Andres Alzate Suarez",
   "CARGO": "SUPERVISOR DE PROCESO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.33,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.33,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 83.3,
   "NOTA_FINAL": 88.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento a diario de los registros de verificación en los documentos establecidos de fabricación.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento de la producción programada.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.67
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.53
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Es una persona muy responsable y entiende claramente el rol que desempeña y su importancia para el exito de la operacion.",
     "recomendaciones": "Considero que puede ser mas generoso con la informacion para con su par .  Por mejorar la informacion  diaria de lo  que sucede en su area , a pesar de que se hacen inversiones paar mejorar su area El no reporta las consecuencias de esas actividades. Debe aceptar desde la ejecucion que no puede interferir con la bodega de materiales de acondicionamiento y que las personas de esa area no dependen de El, hay un conflicto de intereses alli que perjudican la claridad de las BPM",
     "fecha": "2026-11-03",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "centralizar compras",
       "accion": "socializar el procesos por áreas virtual o presencial",
       "fecha": "2024-06-14"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "cronograma para actividades de la empresa para mejora el procesos de compras y realizar comité",
       "accion": "realizar cronograma con gestión humana y definir que actividades se hacen durante el año y las compras a realizar",
       "fecha": "2024-06-14"
      }
     ]
    }
   ]
  },
  {
   "CC": "1118311374",
   "NOMBRE": "Valentina Gutierrez Torres",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.25,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.6,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 90.0,
   "NOTA_FINAL": 95.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1118539374",
   "NOMBRE": "Karen Johana Fajardo Zarta",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.48,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.69,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 92.2,
   "NOTA_FINAL": 92.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.6
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "Funcionaria de mucha importancia en nuestra zona de antioquia, tiene responsabilidades claras y las cumple, ademas tiene mucha habilidad comercial, es resiliente y de caracter y cae muy bien con los clientes externos e internos... Es un perfil para hacer crecer en la empresa a futuro",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1119511222",
   "NOMBRE": "Andres Mauricio Albarracin Franco",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 2.87,
   "COMP_JEFE": 3.04,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.97,
   "PUNTAJE_DESEMPENO": 79.7,
   "PUNTAJE_POTENCIAL": 74.3,
   "NOTA_FINAL": 78.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.85,
     "pct": 85.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.68,
     "pct": 68.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.86,
     "pct": 86.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.102,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.83
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.8
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.67
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "por zona peligrosa recibe poco acompañamiento, debe mejorar en análisis de datos",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Brindar alternativas para el control y automatización de labores repetitivas y tareas claves en el proceso",
       "accion": "Revisar en conjunto con otros ejecutivos mejoras en automatización de gestión documental en pro de optimizar tiempos, adaptación de herramientas ofimáticas",
       "fecha": "2024-06-20"
      }
     ]
    }
   ]
  },
  {
   "CC": "1121826322",
   "NOMBRE": "Luz Mariela Florez Idarraga",
   "CARGO": "COORDINADOR DE CREDITO Y CARTERA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 98.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Cartera",
     "objetivo": "Indicador de mora mayor a 30 días. (Cartera en mora nacional > 30 / Cartera total) * 100% Incluye cobro jurídico y no incluye difícil cobro",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Cartera",
     "objetivo": "Indicador de seguimiento de cartera. (# de clientes en mora >=10 días de vecido con gestión / # de clientes en mora >= 10 día del período ) * 90% Se mi teniendo en cuenta la actividad registrada en el módulo de gestión de cartera",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Cartera",
     "objetivo": "Cumplir con el recaudo de la cartera nacional según los vencimientos del mes. (Recaudo real / Proyección de recaudo) * 100%",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 4.0
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Excelente desempeño en el logro de los objetivos manteniendo adecuada relación laboral y comercial.",
     "recomendaciones": "Durante el 2027 se debe realizar un curso de gestión de crédito y cartera para actualizar conceptos. Evaluar cursos en cámara y comercio, acef, comfandi. Actualizar información de los clientes en mayo/27 y realizar la validación del acuerdo de seguridad a clientes en junio/27.",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1121943906",
   "NOMBRE": "Jerluan Reinaldo Gaviria Betancourt",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 2.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.13,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 78.3,
   "NOTA_FINAL": 86.5,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 1.696,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.8,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.17,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.27
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.27
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no analiza datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1130630846",
   "NOMBRE": "Alejandra Maria Vargas Meneses",
   "CARGO": "ANALISTA DE VENTAS",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.65,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 91.3,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Llevar actualizado el archivo original clientes en una sola base de datos",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Llevar actualizado transferencias por referencia",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.73
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "muy bien",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1130631413",
   "NOMBRE": "Maribel Zuñiga Florez",
   "CARGO": "ANALISTA DE CUENTAS POR PAGAR",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [
    {
     "grupo": "Contabilidad",
     "objetivo": "Eficiencia y confiabilidad en el proceso de causación de facturas / documento equivalente / documento soporte y notas de proveedores",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "Contabilidad",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "Contabilidad",
     "objetivo": "Efectuar inventario de activos fijos durante el año (por lo menos 1 vez por area)",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "Contabilidad",
     "objetivo": "Sanciones o cobros por mora en extemporaneidad de pagos, causados por el ingreso tardio de pasivos",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "Contabilidad",
     "objetivo": "Desempeño general del area -personal a cargo",
     "calificacion": null,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1130673155",
   "NOMBRE": "Jhon Eduar Espinosa Olis",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.6,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 90.0,
   "NOTA_FINAL": 95.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1130675662",
   "NOMBRE": "Nidiam Victoria Ramirez Ospina",
   "CARGO": "AUXILIAR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.6,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 90.0,
   "NOTA_FINAL": 97.0,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Llevar actualizado el archivo clientes en una sola base de datos",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "muy bien",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1130677224",
   "NOMBRE": "Jhovan Alexander Artunduaga Ramos",
   "CARGO": "OPERARIO DE BODEGA DE MATERIALES Y MATERIAS PRIMAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Keler Stiven Rebolledo Villa",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.63,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 90.8,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.67
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Keler Stiven Rebolledo Villa",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1130678526",
   "NOMBRE": "Katerine Andrea Moreno Rojas",
   "CARGO": "ANALISTA DE FACTURACION",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 99.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Eficiencia y confiabilidad en la generación de facturas y notas a clientes. No debe existir demoras a causa de facturación sobre pedidos ya autorizados y de los que haya existencia de producto, siempre y cuando se radiquen antes de 3pm.",
     "calificacion": 0.9966666666666668,
     "pct": 99.7
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Desempeño del personal a Cargo",
     "calificacion": 0.9634,
     "pct": 96.3
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143329946",
   "NOMBRE": "Leidy Katherine Lopez Ortega",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.17,
   "COMP_JEFE": 2.87,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.99,
   "PUNTAJE_DESEMPENO": 64.7,
   "PUNTAJE_POTENCIAL": 74.8,
   "NOTA_FINAL": 67.7,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.91,
     "pct": 91.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.37,
     "pct": 37.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.66,
     "pct": 66.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.04,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.07
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.8
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.4
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no le gustan los cambios ni reportar",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1143853682",
   "NOMBRE": "Jhon Henry Martinez Diaz",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 98.7,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es una persona respetuosa, buen compañero gestión del tiempo, responsabilidad, fiabilidad, trabajo bajo presión y buena presentación personal",
     "recomendaciones": "Mejorar la comunicación  forma en que se dirige a sus compañeros.",
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Capacidad de planificación",
       "objetivo": "Mejorar la planificación de las actividades",
       "accion": "Realizar una propuesta de capacitaciones para mejorar la planificación y pensamiento estratégico y entregar a gerencia para su revisión y aprobación",
       "fecha": "2024-12-16"
      },
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "Mejorar la comunicación con el personal a cargo",
       "accion": "Realizar programación de visitas a las sedes para el año 2025",
       "fecha": "2024-12-16"
      },
      {
       "competencia": "Orientación al cliente",
       "objetivo": "Mantiene una comunicacion cordial y clara con los clientes internos y externos.",
       "accion": "*Mejorar la comunicación para dar a conocer sus puntos de vista a sus compañeros de trabajo internos y externos.",
       "fecha": "2027-01-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1143866215",
   "NOMBRE": "Kelly Marcela Arcos Torres",
   "CARGO": "AUXILIAR CONTABLE",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 98.5,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Confiabilidad y oportunidad del procesamiento de información de recaudos y notas",
     "calificacion": 0.977777777777778,
     "pct": 97.8
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": 0.977777777777778,
     "pct": 97.8
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Obtencion oportuna de los certificados de retencion en la fuente, Ica (antes del 15 de marzo) e Iva",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Angelica Maria Velez Villegas",
     "cc_evaluador": "38554400",
     "rol": "Jefe",
     "aspectos": "Resaltamos su compromiso y responsabilidad, pues  a pesar de su tema medico continua esforzandose y aportando al area.  Todo nuestro apoyo y agradecimiento.",
     "recomendaciones": null,
     "fecha": "2026-10-29",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1143928502",
   "NOMBRE": "Farid Olarte Pinchao",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 93.8,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 93.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143932769",
   "NOMBRE": "Johnathan Perdomo Ramos",
   "CARGO": "LÍDER DE LÍNEAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143934236",
   "NOMBRE": "Viviana Muñoz Florez",
   "CARGO": "OPERARIO DE REVISION OPTICA",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 94.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143950132",
   "NOMBRE": "Anderson Ussa Taborda",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 96.2,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 97.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143953564",
   "NOMBRE": "Leidy Johana Restrepo Coral",
   "CARGO": "AUXILIAR DE FACTURACION",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Katerine Andrea Moreno Rojas",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 97.7,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 96.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Contabilidad",
     "objetivo": "Eficiencia y confiabilidad en la generación de facturas y notas a clientes. No debe existir demoras a causa de facturacion sobre pedidos ya autorizados y de los haya existencia de producto, siempre y cuando se radiquen antes de 3pm",
     "calificacion": 96.0,
     "pct": 96.0
    },
    {
     "grupo": "Contabilidad",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Contabilidad",
     "objetivo": "Recuperación y archivo de cartaportes firmados.",
     "calificacion": 97.0,
     "pct": 97.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.73
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Katerine Andrea Moreno Rojas",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Katerine Andrea Moreno Rojas",
     "cc_evaluador": "1130678526",
     "rol": "Jefe",
     "aspectos": "Fortalezas: Leidy resalto lo respetuosa, responsable y la facilidad para la adaptación a los cambios que se puedan presentar en el proceso.",
     "recomendaciones": "Aspectos a mejorar: Leidy se requiere trabajar en la actitud que toma en los momentos que se requiere realizar correcciones o mejoras en procesos para tener resultados con calidad e implementar planes como auto revisión en registros y buscar mecanismos que permitan tener la recuperación de carta portes a tiempo.",
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Tolerancia a la presión",
       "objetivo": "Logra un control adecuado de sus emociones ante diferentes situaciones adversas",
       "accion": "*Recibir de manera constructiva las correcciones o mejoras en los procesos sin disgustarse.",
       "fecha": "2027-01-30"
      },
      {
       "competencia": "Orientación a resultados con calidad",
       "objetivo": "Realiza bien su trabajo y facilita el de los demás para el logro de los objetivos de Calidad.",
       "accion": "*Realizar auto revisiones en a la generación de documentos y registros contables o guías de despacho para minimizar los reprocesos y tener información exacta en la contabilidad.\n*Implementar mecanismos de para mejorar la recuperación de carta portes (facturas) en el menor tiempo posible.",
       "fecha": "2027-01-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1143960868",
   "NOMBRE": "David Stiven Cortes Chamorro",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 99.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es un colaborador respetuoso, responsable, colaborador, tolerancia a la presión, cumplido con el tiempo laboral, disposición en tiempo que se requiera trabajar horas adicionales, buena presentación personal.",
     "recomendaciones": "S requiere que tenga mas confianza al expresar sus pensamientos e ideas hacia el grupo.",
     "fecha": "2026-11-11",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1143965188",
   "NOMBRE": "Johan Steven Idrobo Beltran",
   "CARGO": "ANALISTA DE MATERIAS PRIMAS",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 97.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de metodologías analíticas implementadas de materias primas.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de informes de análisis de valoración de producto a granel o producto terminado realizado",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de informes de análisis de valoración de producto terminado en Estudio de Estabilidad natural",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "% de informes de análisis de valoración de producto terminado en Estudio de Estabilidad Acelerado",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS: ES UN APOYO INCONDICIONAL EN LAS ACTIVIDADES DEL LABORATORIOS FQ Y EN OTRAS ACTIVIDADES, ES ORGANIZADO, PROACTIVO, TIENE BUENA DISPOSICIÓN PARA ENSEÑAR Y ACOMPAÑAR A SUS COMPAÑEROS.",
     "recomendaciones": "ASPECTO POR MEJORAR: MEJORAR EL ORDEN DE SU PUESTO DE TRABAJO, MEJORAR LA RETROALIMENTACION QUE DA A SUS PARES Y JEFES, EQUILIBRAR EL SEGUIMIENTO QUE REALIZA A LOS DEMAS YA QUE PUEDE LLEGAR HACER INCOMODO",
     "fecha": "2026-10-31",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1143971586",
   "NOMBRE": "Jonny Esteban Rengifo Marin",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": 91.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143980076",
   "NOMBRE": "Anyela Ximena Corcino Carabali",
   "CARGO": "ANALISTA DE CUENTAS POR PAGAR",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.77,
   "PUNTAJE_DESEMPENO": 99.5,
   "PUNTAJE_POTENCIAL": 94.2,
   "NOTA_FINAL": 97.9,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Eficiencia y confiabilidad en el proceso de causación de facturas / documento equivalente / documento soporte y notas de proveedores",
     "calificacion": 0.98,
     "pct": 98.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Sanciones o cobros por mora en extemporaneidad de pagos, causados por el ingreso tardio de pasivos",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Efectuar inventario de activos fijos durante el año (por lo menos 1 vez por area)",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.47
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1143992907",
   "NOMBRE": "Jhon James Galindez Lopez",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 99.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es una persona que se destaca por el trabaja en equipo y compañerismo, respetuoso, responsable, cumplidor de sus funciones, buena presentación personal, trabajo bajo presión.",
     "recomendaciones": "Se requiere que tenga más confianza en el momento de expresar sus pensamientos y decisiones al grupo.",
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Orientación a resultados con calidad",
       "objetivo": "Realiza bien su trabajo y facilita el de los demás para el logro de los objetivos de Calidad.",
       "accion": "*Mejorar la concentración para la revisión de pedidos y así garantizar despachos confiables a los clientes.",
       "fecha": "2027-01-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1144026720",
   "NOMBRE": "Claudia Marcela Hincapie Ospina",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Keler Stiven Rebolledo Villa",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.42,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": null,
     "pct": null
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": null,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.53
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Keler Stiven Rebolledo Villa",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1144043091",
   "NOMBRE": "Angie Tatiana Rendon Benitez",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.08,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.05,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 76.2,
   "NOTA_FINAL": 87.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1144071658",
   "NOMBRE": "Leidy Julieth Hernandez Torres",
   "CARGO": "SUPERNUMERARIA CONTABLE",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 2.92,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.37,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 84.2,
   "NOTA_FINAL": 93.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Eficiencia y confiabilidad en el proceso de causación de facturas / documento equivalente / documento soporte y notas de proveedores",
     "calificacion": 0.951111111111111,
     "pct": 95.1
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Sanciones o cobros por mora en extemporaneidad de pagos, causados por el ingreso tardio de pasivos",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.53
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.47
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.47
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1144079174",
   "NOMBRE": "Maira Alejandra Jaramillo Vallejo",
   "CARGO": "AUXILIAR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 99.2,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Llevar actualizado el archivo clientes en una sola base de datos",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "muy bien",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1144127579",
   "NOMBRE": "Silvia Patricia Loaiza Muñoz",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.08,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.03,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 75.8,
   "NOTA_FINAL": 85.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 85.0,
     "pct": 85.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1144146468",
   "NOMBRE": "Jury Esmeralda Londoño Cruz",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.47,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 86.7,
   "NOTA_FINAL": 90.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1144158428",
   "NOMBRE": "Jesus David Albarracin Montenegro",
   "CARGO": "SUPERVISOR DE PROCESO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.57,
   "PUNTAJE_DESEMPENO": 95.5,
   "PUNTAJE_POTENCIAL": 89.2,
   "NOTA_FINAL": 93.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento a diario de los registros de verificación en los documentos establecidos de fabricación.",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento de la producción programada.",
     "calificacion": 96.0,
     "pct": 96.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1144175006",
   "NOMBRE": "Natalia Castrillon Castro",
   "CARGO": "PSICOLOGA ORGANIZACIONAL",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Yuli Andrea Cardona Londoño",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.87,
   "PUNTAJE_DESEMPENO": 82.2,
   "PUNTAJE_POTENCIAL": 96.7,
   "NOTA_FINAL": 86.6,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Cumpliento de proceso de induccion",
     "calificacion": 0.977,
     "pct": 97.7
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Cumplimiento en los tiempos de selección",
     "calificacion": 0.667,
     "pct": 66.7
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.73
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Yuli Andrea Cardona Londoño",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Yuli Andrea Cardona Londoño",
     "cc_evaluador": "31306547",
     "rol": "Jefe",
     "aspectos": "Se reconoce en Natalia una gestión muy positiva, es una persona que va mas allá de su rol, se preocupa por el bien común e incluso emprende acciones que se encuentran por fuera de su rol, es una colaboradora curiosa, que esta pendiente de las señales de alerta, tiene desempeño de calidad, documentalmente fuerte, trabaja en equipo, muy pila en general",
     "recomendaciones": "Se recomienda a Natalia trabajar en la tolerancia a la frustacción, pues cuando se encuentra bajo frustracción, es reactiva y hostil, puede persivirse enojada por su lenguaje no verbal",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1144199348",
   "NOMBRE": "Daniela Valencia Rodriguez",
   "CARGO": "ASISTENTE DE DOCUMENTACION",
   "AREA": "Aseguramiento de Calidad",
   "JEFE": "Daniela Pelaez Velez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 93.2,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 93.7,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de capacitaciones del sistema de calidad - BPM",
     "calificacion": 0.984,
     "pct": 98.4
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento de las Tablas de Retencion Documental",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento de la migracion de los documentos al Software Daruma",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Divulgaciones",
     "calificacion": 0.756,
     "pct": 75.6
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "DOCUMENTACIÓN VIGENTE",
     "calificacion": 0.7133333333333333,
     "pct": 71.3
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "ESCANNER Y ALMACENAMIENTO DE COA",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "FACTURAS",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "ARCHIVO OFICINA",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Daniela Pelaez Velez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1144199909",
   "NOMBRE": "Diana Katerine Mejia Ramirez",
   "CARGO": "JEFE DE PRODUCCIÓN",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.33,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.63,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 90.8,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.73
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.53
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Katerine es una persona muy profesional en sus actividades y responde ordenadamente a la gestion operacional. Actua siempre con rectitud y pensando en el cumplimiento de los planes. Nos apoya mucho en el mejoramiento documental y analisis de causa raiz para lograr cubrir las NC",
     "recomendaciones": "Como aspectos por mejorar sugiero que ya con el conocimiento que ha alcanzado del proceso , se de la oportunidad de observar otros aspectos tecnicos que suceden a su alrededor y que pueden comprometer la calidad de los productos y/o procesos.",
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Pensamiento estratégico",
       "objetivo": "Capacidad para anticiparse y comprender los cambios del entorno, y establecer su impacto a\ncorto, mediano y largo plazo al interior de la organización.",
       "accion": "Buscar alternativas para la automatización o sistematización de las actividades manuales que se realizan en el dia dia.",
       "fecha": "2024-06-29"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Capacidad para idear soluciones nuevas y/o diferentes dirigidas a crear oportunidades de\ncrecimiento, resolver situaciones que se presentan en el proceso, la organización y/o el\nservicio, con el objeto de contribuir a la sostenibilidad de la organización.",
       "accion": "Potencializar el conocimiento en la implementación de nuevos servicios que generen un impacto tanto a los clientes como a la organización.",
       "fecha": "2024-06-29"
      },
      {
       "competencia": "Pensamiento analítico",
       "objetivo": "Emite datos e información de gestión para el seguimiento de los resultados del área.",
       "accion": "Elaborar una matriz de resultados esperados vs resultados emitidos por calidad",
       "fecha": "2027-01-27"
      },
      {
       "competencia": "Pensamiento analítico",
       "objetivo": "Emite datos e información de gestión para el seguimiento de los resultados del área.",
       "accion": "Elaborar indicadores de ajustes de potencia",
       "fecha": "2027-01-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "1144208833",
   "NOMBRE": "Laura Camila Bejarano Valencia",
   "CARGO": "ASISTENTE DE PRESIDENCIA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 97.9,
   "NOTA_FINAL": 94.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Administración",
     "objetivo": "Confiabilidad en el procesamiento de datos (sin errores en la emisión)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Actas de comités al día (2 días hábiles).",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Cumplimiento de las actividades/proyectos específicos.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Precisar las tareas y conclusiones de los comités de manera clara y completa",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Laura aporta excelente actitud en el desarrollo de sus funciones e impacta positivamente el entorno.",
     "recomendaciones": "Para 2027: Dado el interés manifestado en las áreas de bienestar y gestión humana, se establecerá acuerdo con la jefatura de gestión humana para formalizar las actividades de apoyo en dichas áreas.",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1144211542",
   "NOMBRE": "German David Umaña Cordoba",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.0,
   "PUNTAJE_DESEMPENO": 87.5,
   "PUNTAJE_POTENCIAL": 75.0,
   "NOTA_FINAL": 83.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "German es una persona que a pesar de su discapacidad cumple con las labores que se le asignan , acorde con las actividades que son inherentes al area de acondicionamiento",
     "recomendaciones": null,
     "fecha": "2026-11-13",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1151957527",
   "NOMBRE": "Juan Camilo Rua Obregon",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.15,
   "PUNTAJE_DESEMPENO": 91.2,
   "PUNTAJE_POTENCIAL": 78.8,
   "NOTA_FINAL": 87.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1151958617",
   "NOMBRE": "Edwin Ramirez Pizzo",
   "CARGO": "AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Diego Fernando Trompeta Acosta",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 98.7,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 99.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%. General del área.",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento del cronograma de aseo y rutinas de revisión de balanzas, trampas y temperatura y humedad",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Diego Fernando Trompeta Acosta",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Diego Fernando Trompeta Acosta",
     "cc_evaluador": "16933097",
     "rol": "Jefe",
     "aspectos": "Es un colaborador que trabaja en equipo, es respetuoso, tiene compañerismo, trabajo baja bajo presión, tiene disponibilidad de tiempo, buena presentación, personal y es responsable con sus funciones.",
     "recomendaciones": "Se requiere mejorar la letra y la puntualidad en el horario de llegada.",
     "fecha": "2026-11-09",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1151967126",
   "NOMBRE": "Lina Maria Zuñiga Suarez",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 2.92,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.97,
   "PUNTAJE_DESEMPENO": 99.7,
   "PUNTAJE_POTENCIAL": 74.2,
   "NOTA_FINAL": 92.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Eficiencia y confiabilidad en el proceso de causación de facturas / documento equivalente / documento soporte y notas de proveedores",
     "calificacion": 0.9888888888888888,
     "pct": 98.9
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Sanciones o cobros por mora en extemporaneidad de pagos, causados por el ingreso tardio de pasivos",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores área contable 2026 (total año)",
     "objetivo": "Desempeño general del area -personal a cargo",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 2.87
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Lina es una buena trabajadora pero su nivel de ausentismo es alto. Vale la pena investigar cuales son las razones y poder mirar desde otra optica su situacion de ausentismo. Esta condicion hace que no se le puedan otorgar niveles de responsabilidad frente al proceso.",
     "recomendaciones": null,
     "fecha": "2026-11-13",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1151969794",
   "NOMBRE": "Nicolas Marin Urrea",
   "CARGO": "OPERARIO DE MANTENIMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "John Darwin Delgado Gomez",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.3,
   "PUNTAJE_DESEMPENO": 94.2,
   "PUNTAJE_POTENCIAL": 82.5,
   "NOTA_FINAL": 90.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 92.0,
     "pct": 92.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.33
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.93
    }
   ],
   "FOTO": "",
   "REPORTA_A": "John Darwin Delgado Gomez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1151970696",
   "NOMBRE": "Naryelin Rengifo Ocampo",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.33,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.13,
   "PUNTAJE_DESEMPENO": 86.2,
   "PUNTAJE_POTENCIAL": 78.3,
   "NOTA_FINAL": 83.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 85.0,
     "pct": 85.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 85.0,
     "pct": 85.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.27
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.13
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1152188475",
   "NOMBRE": "David Rojo Arango",
   "CARGO": "PROMOTOR DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Andres Fernando Bohorquez Valencia",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 2.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.17,
   "PUNTAJE_DESEMPENO": 86.7,
   "PUNTAJE_POTENCIAL": 79.2,
   "NOTA_FINAL": 84.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.2
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.07
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Fernando Bohorquez Valencia",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Fernando Bohorquez Valencia",
     "cc_evaluador": "71270689",
     "rol": "Jefe",
     "aspectos": "Funcionario muy respetusoso conmigo pero fuerte con otros, comercialmente es muy habil, la presion inadecuada que a veces se ejerce lo incomoda. Es muy buen tecnico",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1193239813",
   "NOMBRE": "Juan Diego Rodriguez Anacoma",
   "CARGO": "OPERARIO DE BODEGA DE MATERIALES Y MATERIAS PRIMAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Keler Stiven Rebolledo Villa",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.6,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 90.0,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Keler Stiven Rebolledo Villa",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "1193402322",
   "NOMBRE": "Yeison Javier Velez Ceballos",
   "CARGO": "AUXILIAR DE CALIDAD",
   "AREA": "Control de Calidad",
   "JEFE": "Victoria Eugenia Larrañaga Enriquez",
   "COMP_AUTO": 2.75,
   "COMP_JEFE": 2.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.8,
   "PUNTAJE_DESEMPENO": 68.0,
   "PUNTAJE_POTENCIAL": 70.0,
   "NOTA_FINAL": 68.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Aseguramiento y control de calidad",
     "objetivo": "Cumplimiento de Muestras de Retención de acuerdo al programa",
     "calificacion": 68.0,
     "pct": 68.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 2.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.67
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 2.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Victoria Eugenia Larrañaga Enriquez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Victoria Eugenia Larrañaga Enriquez",
     "cc_evaluador": "43200771",
     "rol": "Jefe",
     "aspectos": "FORTALEZAS:  APORTA IDEAS PARA LA REALIZACION DE TAREAS,  TIENE BUENA UNA BUENA AGILIDAD",
     "recomendaciones": "ASPECTOS POR MEJORAR: EL TRABAJO EN EQUIPO CON RELACION A LA COLABORACION CON SUS DEMAS COMPAÑEROS Y ACTIVIDADES, MEJORAR LA RECEPTVIDAD CUANDO SE LE REALICE RETROALIMENTACION SOBRE LOS ASPECTOS POR MEJORAR, MEJORAR LA COMUNICACION ASERTIVA CON SUS PARES, MEJORAR LA ATENCIÓN Y CONCENTRACION CUANDO REALICE SUS ACTIVIDADES, CUMPLIR CON LOS PROCEDIMIENTOS QUE APLIQUEN EN SUS ACTIVIDADES Y BPD",
     "fecha": "2026-10-31",
     "acciones": []
    }
   ]
  },
  {
   "CC": "1193409578",
   "NOMBRE": "Gerson David Correa Alzate",
   "CARGO": "DISEÑADOR MULTIMEDIA Y MARKETING DIGITAL",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Juan Fernando Arango Cadena",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 98.9,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Pauta con anuncios en redes: Dependiendo del ciclo de ventas o objetivo de marketing (tráfico): alcance, impresiones, frecuencia, resultados (clics), costo promedio por resultado (CPL - Costo por Lead), costo por clic (CPL), porcentaje de clics (CTR), tráfico.",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "CUMPLIMIENTO EN LA ATENCIÓN A LOS REQUERIMIENTOS DE DISEÑO / ARTES ICA FUENTE DE INFORMACIÓN: Cuadro historial de ajustes artes",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Archivo con registro de actividades, logros y tiempo de entrega",
     "calificacion": 1.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.87
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Juan Fernando Arango Cadena",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1234190314",
   "NOMBRE": "Andres Felipe Ortega Grisales",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.25,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.7,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 92.5,
   "NOTA_FINAL": 94.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "1234197143",
   "NOMBRE": "Jank Carlos Rojas Granada",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 97.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "14650646",
   "NOMBRE": "Frank Dairo Castañeda Londoño",
   "CARGO": "MENSAJERO",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Laura Camila Bejarano Valencia",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.7,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 92.5,
   "NOTA_FINAL": 97.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Administración",
     "objetivo": "Excelente servicio al cliente interno y externo, que no se presenten quejas por mal servicio",
     "calificacion": 5.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Realización oportuna de las tareas asignadas (Tareas realizadas / tareas asignadas) * 100%",
     "calificacion": 5.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.8
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Laura Camila Bejarano Valencia",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "14678517",
   "NOMBRE": "Mayco Delio Talaga Betancourt",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.45,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 86.2,
   "NOTA_FINAL": 92.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Tiene muy buena actitud hacia su desarrollo tecnico de los procesos en la planta , cumple con las normas establecidas, disciplinado y responsable. Positivo su actitud frente a los cambios hacia la digitalizacion",
     "recomendaciones": "Por mejorar  el aprendizaje de las actividades de los procesos",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "15049263",
   "NOMBRE": "Alberto Antonio Serpa Arrieta",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.43,
   "COMP_JEFE": 2.43,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.83,
   "PUNTAJE_DESEMPENO": 84.0,
   "PUNTAJE_POTENCIAL": 70.9,
   "NOTA_FINAL": 80.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.82,
     "pct": 82.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.7,
     "pct": 70.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.136,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.03
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 2.97
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.53
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no se hace retroalimentacion",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Perseverancia en la consecución de objetivos",
       "objetivo": "mejor habilidad de reportes a entidades",
       "accion": "aprender al elaborar medios magnéticos empresa Samalo y declaración de renta",
       "fecha": "2024-05-01"
      },
      {
       "competencia": "Orientación al servicio",
       "objetivo": "mejorar la comunicación",
       "accion": "traer tisc de mejora de comunicación escrita",
       "fecha": "2024-05-11"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": null,
       "accion": "crear plantillas modelo para mejorar la revisión de impuestos y entrega facturas en mendiola",
       "fecha": "2024-05-18"
      }
     ]
    }
   ]
  },
  {
   "CC": "16844556",
   "NOMBRE": "Victor Anibal Prado Marin",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.35,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.57,
   "PUNTAJE_DESEMPENO": 86.7,
   "PUNTAJE_POTENCIAL": 89.3,
   "NOTA_FINAL": 87.5,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.77,
     "pct": 77.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.91,
     "pct": 91.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.92,
     "pct": 92.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.078,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.4
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.4
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.93
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "le falta en análisis de datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "16897298",
   "NOMBRE": "Euler Joel Velasco Chavez",
   "CARGO": "OPERARIO DE MANTENIMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "John Darwin Delgado Gomez",
   "COMP_AUTO": 3.33,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.28,
   "PUNTAJE_DESEMPENO": 95.5,
   "PUNTAJE_POTENCIAL": 82.1,
   "NOTA_FINAL": 91.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 94.0,
     "pct": 94.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 92.0,
     "pct": 92.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 96.0,
     "pct": 96.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.2
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "John Darwin Delgado Gomez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "16929933",
   "NOMBRE": "Gabriel Enrique Suaza Prada",
   "CARGO": "SUPERVISOR DE MANTENIMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Gabriel es una persona responsable, comprometido y siempre atento a mejorar su proceso de aprendizaje lo que lo ha llevado a conocer y entender sistemas de apoyo critico complejo. Su informacion es confiable y siempre esta dispuesto a colaborar independiente del dia y/o la hora en que se le requiera.",
     "recomendaciones": "Por mejorar continuar con el desarrollo del uso de los aplicativos que se han implementado y manejo de datos para mostar sus logros a traves de indicadores",
     "fecha": "2026-10-29",
     "acciones": []
    }
   ]
  },
  {
   "CC": "16933097",
   "NOMBRE": "Diego Fernando Trompeta Acosta",
   "CARGO": "SUPERVISOR DE BODEGA DE PRODUCTO TERMINADO BPT",
   "AREA": "Comercial y Mercadeo",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 98.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 97.5,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Diferencia en las cantidades despachadas al cliente frente a lo facturado (# de casos presentados en un período)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento en el tiempo de despacho de pedidos (pedidos despachados máximo al día siguiente de emitida la remisión / número total de pedidos facturados) *100%",
     "calificacion": 0.9621,
     "pct": 96.2
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Mantener la documentación al día (formatos de aseo, trampas, balanzas) (carpetas de formatos debidamente diligenciadas)",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Realizar una evaluación trimesteral de las personas a cargo y tomar correctivos necesarios para lograr que la calificación por desempeño del personal a cargo alcance un resultado satisfactorio. (Que cada una de las personas a cargo alcance un resusltado sobresaliente)",
     "calificacion": 0.96,
     "pct": 96.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Se reconoce en Diego su compromiso y dedicación en el desarrollo de sus actividades. Recomendación: mantener actualizados los procedimientos.",
     "recomendaciones": "Incluir en las actividades las recomendaciones de BASC y oficial de cumplimiento: check list de unidad de carga, revisión aleatoria de documentos.",
     "fecha": "2026-11-23",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "BUSCAR ESTRATEGIAS  DE  ADAPTABILIDAD FRENTE  A OBSTYYACULOS  Y CAMBIOS  QUE SE  GENEREN",
       "accion": "GENERAR  ACCIONES  DE EMPATIA HACIA  EL CLIENTE Y DIFERNETES  ACTORES DE LA RELACION LABORAL",
       "fecha": "2025-03-28"
      }
     ]
    }
   ]
  },
  {
   "CC": "18418011",
   "NOMBRE": "Alber Alturo Reyes Renteria",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 96.2,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 95.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.73
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Alturo es una persona que ha crecido con la compañia y sus procesos de aprendizaje le han permitido conocer y poder definir situaciones complejas que se presentan dia a dia. Muy comprometido, fiel y leal a la compañia atento siempre a apoyar donde y cuando se le requiera",
     "recomendaciones": "Debido a su formacion tan basica, a veces le cuesta expresar sus opiniones especialmente de forma escrita, su comunicacion oral es asertiva. es un inspirador de los chicos nuevos y sus opiniones generan credibilidad y sus acciones inspiran respeto y cuidado a la compañia y a sus jefes",
     "fecha": "2026-10-29",
     "acciones": [
      {
       "competencia": "Orientación al servicio",
       "objetivo": "Capacidad para actuar con sensibilidad ante las necesidades de los clientes externos,\ninternos, proveedores, colaboradores y demás grupos de interes.",
       "accion": "Seguir trabajando en estrategias que permitan mejorar la cercanía y el relacionamiento con las personas",
       "fecha": "2024-05-31"
      },
      {
       "competencia": "Pensamiento estratégico",
       "objetivo": "Capacidad para anticiparse y comprender los cambios del entorno, y establecer su impacto a\ncorto, mediano y largo plazo al interior de la organización.",
       "accion": "Fortalecer  el entendimiento y manejo de información numérica y financiera desde la mirada de gasto de personal y su impacto en los resultados de la organización",
       "fecha": "2024-06-29"
      },
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "Capacidad para generar compromiso, asegurar una adecuada conducción de personas,\ndesarrollar el talento y lograr y mantener un clima organizacional armónico y desafiante.",
       "accion": "Realizar el coaching personal, que permita a partir del autoconocimiento la construcción e implementación de herramientas para faciliten el relacionamiento entre: pares, equipo y con las diferentes áreas y personas con las que interactúa.",
       "fecha": "2024-06-29"
      }
     ]
    }
   ]
  },
  {
   "CC": "18618722",
   "NOMBRE": "John Darwin Delgado Gomez",
   "CARGO": "JEFE DE MANTENIMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 2.75,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.0,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 75.0,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.07
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.87
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.87
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Jhon Darwin es una persona que recibe con  buena actitud las recomendaciones y sugerencias. Continua en el proceso de conocimieto y adaptacion a la empresa. a su cargo y a los retos que el area le propone diariamente.",
     "recomendaciones": "Avanza en la elaboracion del mejoramiento documental y de procesos para optimizar el trabajo y en planear y ejecutar asertivamente los proyectos. Ha mantenido con eficiencia el estatus de mantenimiento de los equipos criticos y de operacion diaria",
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Desarrollo y autodesarrollo del talento",
       "objetivo": "Promueve el aprendizaje continuo y uso de nuevas herramientas.",
       "accion": "Continuar con la lectura , correcciones e implemetacion y capacitacion de los POEs",
       "fecha": "2027-01-31"
      },
      {
       "competencia": "Planificación y organización",
       "objetivo": "Propone fechas limites en las asignaciones y en las delegaciones de tareas",
       "accion": "Definir con claridad los proyectos y hacer seguimiento",
       "fecha": "2027-02-02"
      }
     ]
    }
   ]
  },
  {
   "CC": "19603493",
   "NOMBRE": "Jose Ricardo Bedoya Motezuma",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.96,
   "COMP_JEFE": 3.3,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.57,
   "PUNTAJE_DESEMPENO": 83.7,
   "PUNTAJE_POTENCIAL": 89.1,
   "NOTA_FINAL": 85.3,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.93,
     "pct": 93.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.58,
     "pct": 58.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.21,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.6
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.4
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.07
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "22741377",
   "NOMBRE": "Yady Vanessa Rojas Escobar",
   "CARGO": "ANALISTA DE COSTOS",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 3.25,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.45,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 86.2,
   "NOTA_FINAL": 88.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Costos e Inventarios",
     "objetivo": "Calcular y efectuar seguimiento a las variaciones representativas en los costos de productos por referencia frente a un costo de referencia normalizado según las órdenes de producción.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Costos e Inventarios",
     "objetivo": "Validar que los costos contabilizados se asignen a las ordenes de producción del periodo. (costo aplicado acumulado / costo causado acumulado * 100%)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Costos e Inventarios",
     "objetivo": "Cumplimiento del cronograma de inventarios. (Inventarios realizados / Inventarios programados * 100%)",
     "calificacion": 60.0,
     "pct": 60.0
    },
    {
     "grupo": "Costos e Inventarios",
     "objetivo": "Garantizar que el registro de los ajustes resultantes de los inventarios físicos se realicen a más tardar en el mismo mes en que se hace el inventario. Los ajustes resultantes de los inventarios realizados al corte del 31 de diciembre, deben quedar registrados en el mismo mes de diciembre. (Inventarios cerrados con ajustes / Inventarios realizados * 100%)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.73
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.67
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.33
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.07
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Se obsesrva Yady un mejor desempeño en el desarrollo de sus funciones. Se solicita mejorrar en el autocontrol y verificación de la información y datos generados. Especial atención al cumplimiento del cronograma de inventarios.",
     "recomendaciones": "Se tiene como apoyo en la generación de información un aplicativo en desarrollo actual y se tiene como fecha límite de implementación febrero 28 /27. Documentar las políticas y procedimientos del área, febrero 28/27. En conjunto con la jefe de contabilidad definir un back up para la generación de información y que se encuentre capacitado antes del 31 de marzo/27.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ]
  },
  {
   "CC": "25165530",
   "NOMBRE": "Martha Cecilia Aguirre Hernandez",
   "CARGO": "SERVICIOS GENERALES",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Laura Camila Bejarano Valencia",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 95.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Administración",
     "objetivo": "Limpieza del área administrativa y cafetería.",
     "calificacion": 5.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Atención de la cafetería.",
     "calificacion": 5.0,
     "pct": 100.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Atención cordial al personal interno y externo.",
     "calificacion": 4.0,
     "pct": 80.0
    },
    {
     "grupo": "Administración",
     "objetivo": "Aseo una vez a la semana a los baños de BPT",
     "calificacion": 5.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Laura Camila Bejarano Valencia",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "27473484",
   "NOMBRE": "Sandra Jazmin Hernandez Fuertes",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.37,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 84.2,
   "NOTA_FINAL": 90.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Sandra es una colaboradora responsable y cuidadosa en las labores asignadas.",
     "recomendaciones": "Sandra solicito cambio de puesto y prefirio asumir labores que demandan mayor esfuerzo fisico , se le permitio hacerlo sin que se causaran traumatismos",
     "fecha": "2026-11-03",
     "acciones": []
    }
   ]
  },
  {
   "CC": "31306547",
   "NOMBRE": "Yuli Andrea Cardona Londoño",
   "CARGO": "JEFE DE GESTION HUMANA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 98.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Talento Humano",
     "objetivo": "Asegurar las afiliaciones de EPS, ARL, AFP y caja de compensacion de todo el personal.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "Disminución del indicador de rotación de personal",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "Promover el bienestar de las personas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "Cumplimiento del plan de capacitación anual de las diferentes áreas de la empresa.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Talento Humano",
     "objetivo": "Cumplimiento oportuno y efectivo de las evaluaciones de personal medido a través de la mejora en el desempeño de las personas.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.87
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Excelente desmpeño de sus funciones con impacto positivo en el bienestar del personal y apoyo estratégico al desarrollo del personal de las diferentes áreas de la empresa.",
     "recomendaciones": "Para el año 2027 se solicita hacer especial seguimiento y revisión a los temas de relaciones laborales: contractual, auditar conceptos ugpp (nómina, registros contables y documentos se encuentren consistentes), dotacion y cumplimiento normativo. Realizar auditoría de conceptos UGPP antes del cierre del primer semestre/2027. Implementar evaluaciones periódicas.",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "32865564",
   "NOMBRE": "Martha Patricia Esmeral de Mier",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.7,
   "COMP_JEFE": 3.13,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.36,
   "PUNTAJE_DESEMPENO": 81.7,
   "PUNTAJE_POTENCIAL": 83.9,
   "NOTA_FINAL": 82.4,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.98,
     "pct": 98.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.8,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.67,
     "pct": 67.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.28,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.27
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.27
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.07
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.07
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no analiza datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Aportar propuestas para las mejoras de los procesos",
       "accion": "Implementar carpeta para tener toda la información del personal de Proservis y esta pueda ser compartida.",
       "fecha": "2024-07-01"
      }
     ]
    }
   ]
  },
  {
   "CC": "34571187",
   "NOMBRE": "Nancy Patricia Guenge Tombe",
   "CARGO": "SERVICIOS GENERALES Y LAVANDERIA",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.33,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.6,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 90.0,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Nancy es una persona afable que trabaja con amor y respeto por la empresa y sus directivos. Conoce su trababjo y cuando puede hacerlo se esfuerza por hacerlo bien. Cultiva entre las personas nuevas el respeto y compromiso y en cierat forma hace que las personas trabajen y umplan sus funciones",
     "recomendaciones": "Lamentablemente sus problemas de salud le impiden trabajar de forma continua , se incapacita con frecuencia y requiere permisos personales con mas frecuencia que la mayoria de sus pares",
     "fecha": "2026-10-29",
     "acciones": [
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "Capacidad para generar compromiso, asegurar una adecuada conducción de personas,\ndesarrollar el talento y lograr y mantener un clima organizacional armónico y desafiante.",
       "accion": "Autoreconocimiento de la gestión que se realiza dia dia, que te permita generar la seguridad del impacto que logras para las organización y las personas y puedas fortalecer la confianza y seguridad en si misma.",
       "fecha": "2024-06-29"
      },
      {
       "competencia": "Perseverancia en la consecución de objetivos",
       "objetivo": "Capacidad para actuar con firmeza y constancia en la ejecución de proyectos y en la\nconsecución de objetivos.",
       "accion": "Darle y mantener la prioridad a los proyectos estratégicos que permitan el crecimiento y evolución de los servicios de la organización.",
       "fecha": "2024-06-29"
      }
     ]
    }
   ]
  },
  {
   "CC": "38553367",
   "NOMBRE": "Mercedes Villegas Agudelo",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.42,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": 93.8,
   "PUNTAJE_POTENCIAL": 81.2,
   "NOTA_FINAL": 90.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Mercedes lleva bastante tiempo en la empresa , su comportamiento es bueno , respetuoso y su trabajo individual es de alta calidad",
     "recomendaciones": "Para mejorar sugeriria que ella con la experiencia y conocimeinto que tiene de las labores de acondicionamiento podria desde su propio lugar asumir mayor liderazgo haciendo que el personal nuevo sea mas comprometido y cumpla las normas",
     "fecha": "2026-11-03",
     "acciones": []
    }
   ]
  },
  {
   "CC": "38554400",
   "NOMBRE": "Angelica Maria Velez Villegas",
   "CARGO": "JEFE DE CONTABILIDAD",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Andres Felipe Olave Arango",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 94.0,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 95.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cumplimiento presentación de impuestos. (Nro de obligaciones tributarias del mes presentadas con al menos 48 horas de anticipación al vencimiento / Nro de obligaciones tributarias del mes totales) * 100%",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Oportunidad en el informe de estados financieros mensual (máximo día 10 calendario)",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Calcular, efectuar seguimiento y presentar alertas al comité financiero sobre los rubros de P&G que presenten variaciones significativas vs año anterior y vs presupuesto. Ej: (ebitda del período / ebitda proyectado del período) * 100%, (rubros del gasto de ventas del período / gastos de ventas proyectados) * 100%, (rubros del costo de ventas del período / rubros del costo de ventas proyectados ) * 100%",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Realizar una evaluación trimestral de las personas a cargo y tomar correctivos necesarios para lograr que la calificación por desempeño del personal a cargo alcance un resultado satisfactorio (Que cada una de las personas a cargo alcance un resultado sobresaliente)",
     "calificacion": 0.9,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Entrega de informes financieros NIIF semestral (antes del 25 de julio) y anual (antes del 25 de marzo) (Informes presentados dentro de la fecha establecida / informes totales) * 100%",
     "calificacion": 0.9,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.87
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Andres Felipe Olave Arango",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Andres Felipe Olave Arango",
     "cc_evaluador": "16283018",
     "rol": "Jefe",
     "aspectos": "Empleada valiosa para la compañía con futura proyección.",
     "recomendaciones": "Implementar en el corto plazo proyecto de automatización de generación de informes y prespuesto con cronograma (marzo/27). Evaluar programa de formación en finanzas y/ administración.",
     "fecha": "2026-11-12",
     "acciones": []
    }
   ]
  },
  {
   "CC": "40367782",
   "NOMBRE": "Luz Marina Lozano Alvarado",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.22,
   "COMP_JEFE": 2.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.03,
   "PUNTAJE_DESEMPENO": 81.7,
   "PUNTAJE_POTENCIAL": 75.9,
   "NOTA_FINAL": 80.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.87,
     "pct": 87.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.66,
     "pct": 66.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.92,
     "pct": 92.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.103,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.53
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.93
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.9
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "vendedora ya pensionado, cumple lo indicado",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "5040124",
   "NOMBRE": "Julio Jose Alfaro Lopez",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.13,
   "COMP_JEFE": 2.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.92,
   "PUNTAJE_DESEMPENO": 90.8,
   "PUNTAJE_POTENCIAL": 73.0,
   "NOTA_FINAL": 85.5,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.833,
     "pct": 83.3
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 1.01,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.129,
     "pct": null
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.89,
     "pct": 89.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.7
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.6
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.47
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.4
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.33
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "compañero ya pensionado, cumple con su ppto de ventas",
     "recomendaciones": null,
     "fecha": "2026-10-28",
     "acciones": []
    }
   ]
  },
  {
   "CC": "55163944",
   "NOMBRE": "Liliana Ramirez Delgado",
   "CARGO": "SUPERVISOR DE PROCESO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.63,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 90.8,
   "NOTA_FINAL": 93.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento a diario de los registros de verificación en los documentos establecidos de fabricación.",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento de la producción programada.",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Liliana forma parte de ese grupo de personas que a pesar de su formacin basica han aprendido y crecido en conocimientos y responsabilidades . Se caracteriza por cumplir y hacer cumplir las normas que permiten que los proceso funcionen correctamente  asegurando la calidad de los procesos y evitando siempre que se generen errores y contaminaciones. Es una mano derecha muy importante en planta.  Tiene muy buen sentido de la organizacion de las funciones de las personas a cargo teniendo en cuenta sus fortalezas.",
     "recomendaciones": "Ha tenido problemas de salud que igual no le impiden cumplir sus funciones. Su capacidad de organizacion y disciplina seria maarvillosa en el area de acondicionamiento, lamentablemente no le gusta esa operacion y prefiere la planta.",
     "fecha": "2026-10-29",
     "acciones": []
    }
   ]
  },
  {
   "CC": "6097713",
   "NOMBRE": "Edier Farley Munoz Perez",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.65,
   "PUNTAJE_DESEMPENO": 93.8,
   "PUNTAJE_POTENCIAL": 91.2,
   "NOTA_FINAL": 93.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.47
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.47
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Edier es una persona muy colaboradora y consciente de la importancia de hacer las cosas bien.  Respetuoso y comprometido con la empresa",
     "recomendaciones": "La situacion de salud que no le permite hacer las actividades para las que se le entreno por varios años le impide formar parte del equipo de produccion lo cual es una perdida .",
     "fecha": "2026-10-29",
     "acciones": [
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "Capacidad para generar compromiso, asegurar una adecuada conducción de personas,\ndesarrollar el talento y lograr y mantener un clima organizacional armónico y desafiante.",
       "accion": "Propiciar espacios para poder generar acuerdos entre áreas y pares en pro de los resultados de la compañía, sin estar a la defensiva y valorando el conocimiento de ambos lados.",
       "fecha": "2024-05-31"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Capacidad para idear soluciones nuevas y/o diferentes dirigidas a crear oportunidades de\ncrecimiento, resolver situaciones que se presentan en el proceso, la organización y/o el\nservicio, con el objeto de contribuir a la sostenibilidad de la organización.",
       "accion": "Aprovechar la asesoría en innovación para poder implementar los servicios de nómina con un diferencial en el mercado que nos permita posicionarnos de manera diferente",
       "fecha": "2024-06-29"
      }
     ]
    }
   ]
  },
  {
   "CC": "66847197",
   "NOMBRE": "Victoria Eugenia Ramos Aragon",
   "CARGO": "JEFE DE VENTAS - ADMINISTRACION",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Juan Fernando Arango Cadena",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.87,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.7,
   "NOTA_FINAL": 99.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Llevar actualizado el archivo Clientes en una sola base de datos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Actualizar informes IMG",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Mercadeo y Ventas",
     "objetivo": "Actualizar informes de ventas",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Juan Fernando Arango Cadena",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "66911543",
   "NOMBRE": "Irma Nelly Muñoz Collazos",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Irma es una persona que se caracteriza por su comportamiento excelente y su trabajo hecho con esmero  y pulcritud siempre desde la vision de las BPM.  Asume con personalidad el liderazgo que ha desarrollado y usa  su experiencia y antiguedad en la empresa para inducir al personal nuevo a hacer las cosas bien hechas. Evita el desorden y no permite que se genere  caos en el area lo que le molesta a personas que no cumplen las normas .",
     "recomendaciones": "Respeto mucho su capacidad de trabajo y su compromiso para cumplir las metas que se programan en el area y que a veces no se cumplen por indisciplina y/o desorden organizacional",
     "fecha": "2026-11-03",
     "acciones": []
    }
   ]
  },
  {
   "CC": "67017197",
   "NOMBRE": "Luz Argenis Diaz Martinez",
   "CARGO": "ANALISTA DE TESORERIA",
   "AREA": "Administrativa y Financiera",
   "JEFE": "Angelica Maria Velez Villegas",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.87,
   "PUNTAJE_DESEMPENO": 99.0,
   "PUNTAJE_POTENCIAL": 96.7,
   "NOTA_FINAL": 98.3,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Confiabilidad y eficiencia en el procesamiento de información.",
     "calificacion": 0.9933333333333336,
     "pct": 99.3
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Sanciones o cobros por mora en extemporaneidad de pagos.",
     "calificacion": 0.997777777777778,
     "pct": 99.8
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Saldos en la cuenta contable 1330 al cierre deberia ser CERO, saldos diferentes deben estar justificamente soportados e informados al area responsable y a la gerencia financiera.",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Medir la oportunidad y cumplimiento en la fecha de cierre contable estipulada.",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Realizar los pagos de nómina, impuestos y proveedores oportunamente según los compromisos adquiridos y la política de pagos.",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Creación de cuentas bancarias en portales bancarios y aplicativo contable sin errores.",
     "calificacion": 0.98,
     "pct": 98.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Mantener el control de los gastos transaccionales (gmf y comisiones) de acuerdo a la meta establecida por la gerencia financiera.",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Mantener actualizado el flujo de caja proyectado y efectuar la comparacion frente a la ejecución.",
     "calificacion": 0.95,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.87
    },
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 3.73
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Angelica Maria Velez Villegas",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "67024113",
   "NOMBRE": "Leydi Maria Puente Coicue",
   "CARGO": "OPERARIO DE PROCESOS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 96.2,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 97.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "67024752",
   "NOMBRE": "Vannesa Ardila Cano",
   "CARGO": "JEFE DE COMPRAS",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 3.08,
   "COMP_JEFE": 3.58,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.38,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": 84.6,
   "NOTA_FINAL": null,
   "FUENTE_INDICADORES": null,
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.53
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": false,
   "FEEDBACK": []
  },
  {
   "CC": "71190648",
   "NOMBRE": "Alexis de Jesus Restrepo Arango",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.26,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.21,
   "PUNTAJE_DESEMPENO": 70.0,
   "PUNTAJE_POTENCIAL": 80.2,
   "NOTA_FINAL": 73.1,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.8,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.35,
     "pct": 35.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.63,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.97
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.87
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "71270689",
   "NOMBRE": "Andres Fernando Bohorquez Valencia",
   "CARGO": "GERENTE REGIONAL",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.73,
   "PUNTAJE_DESEMPENO": 91.0,
   "PUNTAJE_POTENCIAL": 93.3,
   "NOTA_FINAL": 91.7,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas / presupuesto",
     "calificacion": 1.06,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Recaudo/ presupuesto de recaudo",
     "calificacion": 0.82,
     "pct": 82.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.87
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.87
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.73
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.47
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "buen trabajador",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "Capacidad para generar compromiso, asegurar una adecuada conducción de personas,\ndesarrollar el talento y lograr y mantener un clima organizacional armónico y desafiante",
       "accion": "Realizar el coaching personal, que permita a partir del autoconocimiento la construcción e implementación de herramientas para faciliten el relacionamiento entre: pares, equipo y con las diferentes áreas y personas con las que interactuo",
       "fecha": "2024-06-30"
      }
     ]
    }
   ]
  },
  {
   "CC": "71737765",
   "NOMBRE": "Abelardo Loaiza Correa",
   "CARGO": "GERENTE NACIONAL DE VENTAS",
   "AREA": "Mercadeo y Ventas - Admon",
   "JEFE": "Juan Fernando Arango Cadena",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.78,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 94.6,
   "NOTA_FINAL": 96.6,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas /presupuesto",
     "calificacion": 1.04,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Recaudo/ presupuesto de recaudo",
     "calificacion": 0.95,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.73
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Juan Fernando Arango Cadena",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "7177036",
   "NOMBRE": "Yoan Manuel Gonzalez Patiño",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.87,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.45,
   "PUNTAJE_DESEMPENO": 79.3,
   "PUNTAJE_POTENCIAL": 86.3,
   "NOTA_FINAL": 81.4,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.04,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.54,
     "pct": 54.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.84,
     "pct": 84.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.093,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.47
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "trabaja con un grupo, y se acomoda a las situaciones q exige la empresa",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  },
  {
   "CC": "7368627",
   "NOMBRE": "Amilkar Asmeth Causil Vergara",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.7,
   "COMP_JEFE": 2.83,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.17,
   "PUNTAJE_DESEMPENO": 95.7,
   "PUNTAJE_POTENCIAL": 79.3,
   "NOTA_FINAL": 90.8,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.99,
     "pct": 99.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.88,
     "pct": 88.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.071,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.5
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.17
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.13
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.93
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "se demora mucho en responder las solicitudes pero tiene claro los objetivos de edo",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "74359248",
   "NOMBRE": "Jesus David Medina Garcia",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.61,
   "COMP_JEFE": 2.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.11,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 77.8,
   "NOTA_FINAL": 86.3,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.93,
     "pct": 93.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.5,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.77,
     "pct": 77.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.03,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.93
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.87
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.73
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "vendedor q no da mas de lo ya se conoce",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Orientación al servicio",
       "objetivo": "Mejorar la respuesta a los incumplimientos a los compromisos",
       "accion": "Conocer muy bien los limites y alcances",
       "fecha": "2024-05-01"
      }
     ]
    }
   ]
  },
  {
   "CC": "75080348",
   "NOMBRE": "Alejandro Molina Molina",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.61,
   "COMP_JEFE": 3.3,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.43,
   "PUNTAJE_DESEMPENO": 82.7,
   "PUNTAJE_POTENCIAL": 85.7,
   "NOTA_FINAL": 83.6,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.83,
     "pct": 83.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.91,
     "pct": 91.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.74,
     "pct": 74.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.088,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 3.4
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.3
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.27
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.2
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "recibe indicaciones de buena forma, atiende indicaciones",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  },
  {
   "CC": "76329442",
   "NOMBRE": "Jaime Andres Quintero Calambas",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.35,
   "COMP_JEFE": 3.09,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.19,
   "PUNTAJE_DESEMPENO": 83.3,
   "PUNTAJE_POTENCIAL": 79.8,
   "NOTA_FINAL": 82.2,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.5,
     "pct": 50.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 1.01,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.11,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.07
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "atiende una zona dificil, no creo q cambie mucho , debe analizar mas datos",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Orientación al servicio",
       "objetivo": "Mejorar la respuesta a los clientes internos",
       "accion": "Implementar y agendar las fechas de entrega de la información",
       "fecha": "2024-05-02"
      },
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Realizar estrategias para las mejoras de los procesos",
       "accion": "Implementar la forma de entrega de la información",
       "fecha": "2024-06-02"
      },
      {
       "competencia": "Perseverancia en la consecución de objetivos",
       "objetivo": "Generar alternativas para el cumplimiento de objetivos",
       "accion": "Implementar reuniones para las revisiones de los procesos y seguimiento",
       "fecha": "2024-07-02"
      }
     ]
    }
   ]
  },
  {
   "CC": "78713528",
   "NOMBRE": "Alfonso Luis Mendoza Cabrales",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.22,
   "COMP_JEFE": 3.48,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.37,
   "PUNTAJE_DESEMPENO": 98.3,
   "PUNTAJE_POTENCIAL": 84.3,
   "NOTA_FINAL": 94.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.02,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.95,
     "pct": 95.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.105,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.73
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.5
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "persona dedicada, le falta revisar mejor datos",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  },
  {
   "CC": "79778881",
   "NOMBRE": "Andres Fernando Linares Delgado",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.13,
   "COMP_JEFE": 2.74,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.9,
   "PUNTAJE_DESEMPENO": 78.7,
   "PUNTAJE_POTENCIAL": 72.4,
   "NOTA_FINAL": 76.8,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.94,
     "pct": 94.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.42,
     "pct": 42.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 1.21,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.098,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.33
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.9
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.87
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.67
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.6
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "vendedor q se incapacita mucho, no le gusta salir de su zona geográfica de confort",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "80733270",
   "NOMBRE": "Edgar Edevaldo Bermeo Abella",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.35,
   "COMP_JEFE": 3.13,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.22,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 80.4,
   "NOTA_FINAL": 90.6,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Venta/ Presupuesto",
     "calificacion": 0.929,
     "pct": 92.9
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.97,
     "pct": 97.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.74,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.83
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.13
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.07
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.67
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "85167369",
   "NOMBRE": "Hernan Yepez Ruidiaz",
   "CARGO": "GERENTE REGIONAL",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.45,
   "PUNTAJE_DESEMPENO": 83.2,
   "PUNTAJE_POTENCIAL": 86.2,
   "NOTA_FINAL": 84.1,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas / presupuesto",
     "calificacion": 0.974,
     "pct": 97.4
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Recaudo/ presupuesto de recaudo",
     "calificacion": 0.6904,
     "pct": 69.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.4
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.27
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.13
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "le falta mas acompañamiento en tiempo real  a los vendedores",
     "recomendaciones": null,
     "fecha": "2026-11-09",
     "acciones": [
      {
       "competencia": "Capacidad de planificación",
       "objetivo": "realizar presentaciones de estados financieros a la Gerencia",
       "accion": "escoger una empresa del grupo para preparar la información financiera y realizar una presentación en la alineación del equipo con un espacio de 20 minutos",
       "fecha": "2024-12-09"
      },
      {
       "competencia": "Liderazgo y comunicación",
       "objetivo": "comunicación asertiva",
       "accion": "lectura, y autogestión de mejor la habilidad de comunicarse con el equipo tanto verbal, escrito y visual y así aperturarse con las demás  áreas que participan en el proceso proyectándose para ejecutar un nuevo rol al interior de la compañía",
       "fecha": "2025-01-31"
      }
     ]
    }
   ]
  },
  {
   "CC": "86078378",
   "NOMBRE": "Luis Albeiro Castaño Chasqui",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 2.92,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.35,
   "PUNTAJE_DESEMPENO": 87.5,
   "PUNTAJE_POTENCIAL": 83.7,
   "NOTA_FINAL": 86.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.2
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "87511967",
   "NOMBRE": "Leoncio Taramuel Chiran",
   "CARGO": "SUPERVISOR DE PROCESOS (GENERALES)",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 94.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento a diario de los registros de verificación en los documentos establecidos de fabricación.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Cumplimiento de la producción programada.",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa y proactividad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Leoncio es una gran persona y excelente profesional que asume con respeto y compromiso las actividades y responsabilidades que se le asignan, posee un sentido de responsabilidad que lo ha llevado dirigir los procesos siempre busca el respaldo y el apoyo tecnico en la direccion tecnica y /o en las personas que ha tenido cerca como profesionales responsables de la operacion. Tiene caracter y capacidad de resolver problemas y /o situaciones de orden personal y tecnico con su equipo. Conoce y atiende los procedimientos. Cumple",
     "recomendaciones": "Ultimamente nos hemos enfocado en aprender a hacer las planeaciones diarias de la operacion con mayor cuidado y acorde con la realidad de las areas los equipos y el personal que se tiene a la mano. Esta desarrollando la habilidad y seguramente lo va a lograr pues como pocos tiene la fortaleza de conocer los procesos",
     "fecha": "2026-11-03",
     "acciones": []
    }
   ]
  },
  {
   "CC": "91016310",
   "NOMBRE": "Linderman Fontecha Sanchez",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.3,
   "COMP_JEFE": 2.96,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.1,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 77.4,
   "NOTA_FINAL": 86.2,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.88,
     "pct": 88.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.84,
     "pct": 84.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.98,
     "pct": 98.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.69,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.83
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.03
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.8
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "debe analizar mas datos y mas frecuencia de visitas",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Mejorar los procesos a cargo",
       "accion": "Implementar las actividades que hacen parte de su rol",
       "fecha": "2024-07-01"
      }
     ]
    }
   ]
  },
  {
   "CC": "91325743",
   "NOMBRE": "Alexi Torrecilla Arriola",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.13,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.08,
   "PUNTAJE_DESEMPENO": 84.0,
   "PUNTAJE_POTENCIAL": 77.0,
   "NOTA_FINAL": 81.9,
   "FUENTE_INDICADORES": "mercadeo",
   "INDICADORES": [
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 1.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.87,
     "pct": 87.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.65,
     "pct": 65.0
    },
    {
     "grupo": "Indicadores Mercadeo y Ventas 2026 · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 1.28,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.0
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.8
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": []
  },
  {
   "CC": "94288034",
   "NOMBRE": "Hector Fabio Losada Hernandez",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.52,
   "COMP_JEFE": 3.04,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.23,
   "PUNTAJE_DESEMPENO": 75.3,
   "PUNTAJE_POTENCIAL": 80.9,
   "NOTA_FINAL": 77.0,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.91,
     "pct": 91.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.62,
     "pct": 62.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.73,
     "pct": 73.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.083,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 4.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.2
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 3.13
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.6
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "a veces s bloquea ante nuevas situaciones, no le gustan los cambios",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": [
      {
       "competencia": "Innovación y creatividad",
       "objetivo": "Generar alternativas de bienestar para brindar valor agregado al cliente",
       "accion": "Gestionar con las entidades aliadas capacitaciones para motivar al personal \nSeguimiento al día de la familia de los trabajadores, iniciativa que el cliente implementó este año",
       "fecha": "2024-06-19"
      }
     ]
    }
   ]
  },
  {
   "CC": "94288981",
   "NOMBRE": "Diego Fernando Losada Hernandez",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 3.48,
   "COMP_JEFE": 2.74,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.03,
   "PUNTAJE_DESEMPENO": 88.0,
   "PUNTAJE_POTENCIAL": 75.9,
   "NOTA_FINAL": 84.4,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.97,
     "pct": 97.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 1.27,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 0.67,
     "pct": 67.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.144,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.8
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.9
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.87
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.8
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 2.67
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.53
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "no acepta de buena manera los cambios no se hace retroalimentación pq el no reporta bien",
     "recomendaciones": null,
     "fecha": "2026-10-27",
     "acciones": []
    }
   ]
  },
  {
   "CC": "94508788",
   "NOMBRE": "Harold Julian Rodriguez Azcarate",
   "CARGO": "OPERARIO DE ACONDICIONAMIENTO",
   "AREA": "Técnica y de Operaciones",
   "JEFE": "Margarita Sanchez Lopez",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 3.0,
   "PUNTAJE_DESEMPENO": 91.2,
   "PUNTAJE_POTENCIAL": 75.0,
   "NOTA_FINAL": 86.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Comportamiento y aplicación de las BPM",
     "calificacion": 85.0,
     "pct": 85.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Entrega a tiempo de las operaciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Asistencia a las capacitaciones",
     "calificacion": 95.0,
     "pct": 95.0
    },
    {
     "grupo": "INDICADORES PARA BPM",
     "objetivo": "Uso adecuado de los uniformes, equipos e implementos",
     "calificacion": 95.0,
     "pct": 95.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 3.0
    },
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.0
    },
    {
     "nombre": "Tolerancia a la presión",
     "puntaje": 3.0
    },
    {
     "nombre": "Trabajo en equipo",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Margarita Sanchez Lopez",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Margarita Sanchez Lopez",
     "cc_evaluador": "41773547",
     "rol": "Jefe",
     "aspectos": "Es una persona que a pesar de su discapacidad se esmera por asumir resposabilidades y cumplirlas eficientemente, es muy colaorador en todas las areas que se le requieran",
     "recomendaciones": null,
     "fecha": "2026-11-13",
     "acciones": []
    }
   ]
  },
  {
   "CC": "98385996",
   "NOMBRE": "Juan Jose Palacios Vallejo",
   "CARGO": "REPRESENTANTE DE VENTAS",
   "AREA": "Mercadeo y Ventas - Nacional",
   "JEFE": "Abelardo Loaiza Correa",
   "COMP_AUTO": 2.83,
   "COMP_JEFE": 3.04,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.96,
   "PUNTAJE_DESEMPENO": 88.0,
   "PUNTAJE_POTENCIAL": 73.9,
   "NOTA_FINAL": 83.8,
   "FUENTE_INDICADORES": "indicadores2026",
   "INDICADORES": [
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Ventas/Presupuesto",
     "calificacion": 0.99,
     "pct": 99.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Nro de visitas Realizadas /Nro de Visitas Programadas",
     "calificacion": 0.65,
     "pct": 65.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct)",
     "objetivo": "Cobro de Cartera /Presupuesto de Cartera",
     "calificacion": 1.11,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores Laboratorios EDO 2026 (ene-oct) · dato, no entra al promedio",
     "objetivo": "Gastos de Ventas/ Valor Ventas",
     "calificacion": 0.088,
     "pct": null
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al cliente",
     "puntaje": 3.6
    },
    {
     "nombre": "Planificación y organización",
     "puntaje": 3.0
    },
    {
     "nombre": "Flexibilidad y adaptación",
     "puntaje": 2.8
    },
    {
     "nombre": "Orientación a resultados con calidad",
     "puntaje": 2.73
    },
    {
     "nombre": "Pensamiento analítico",
     "puntaje": 2.67
    },
    {
     "nombre": "Desarrollo y autodesarrollo del talento",
     "puntaje": 2.47
    }
   ],
   "FOTO": "",
   "REPORTA_A": "Abelardo Loaiza Correa",
   "COMPLETO": true,
   "FEEDBACK": [
    {
     "evaluador": "Abelardo Loaiza Correa",
     "cc_evaluador": "71737765",
     "rol": "Jefe",
     "aspectos": "le hace falta mucho en análisis de datos",
     "recomendaciones": null,
     "fecha": "2026-10-26",
     "acciones": []
    }
   ]
  }
 ]
};
