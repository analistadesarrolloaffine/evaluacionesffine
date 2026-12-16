/**
 * Datos de evaluación PROSERVIS y AFFINE — generado por build_pt.py
 * Competencias y Valores en escala 1 a 4 (en % = nota / 4 × 100). Pesos por rol según los árboles.
 * Eje X (Desempeño) = Competencias · Eje Y (Potencial) = Valores. NOTA_FINAL = 70% comp. + 30% valores.
 * EMPRESA = PROSERVIS | AFFINE (el usuario elige ver una o ambas).
 */
window.EVAL_PT = {
 "empresa": "PROSERVIS · AFFINE",
 "medicion": "Evaluación 2026",
 "fuente": "ptfinal.xlsx · ARBOL_DE_EVALUACION2025 - PT 4 · ARBOL_DE_EVALUACION2025 - AFFINE 2",
 "empresas": [
  "PROSERVIS",
  "AFFINE"
 ],
 "reglas": {
  "comp_escala_max": 4,
  "dashboard_pct": true,
  "eje_x": {
   "nombre": "Competencias",
   "corto": "Comp.",
   "campo_escala": "COMP_ESCALA",
   "escala": 4,
   "falta": "sin calificación de competencias"
  },
  "eje_y": {
   "nombre": "Valores",
   "corto": "Val.",
   "campo_escala": "VAL_ESCALA",
   "escala": 4,
   "falta": "sin calificación de valores"
  },
  "nota_texto": "70% comp. + 30% valores",
  "nota_campo_escala": null,
  "grupos_competencias": [
   {
    "nombre": "Competencias",
    "items": [
     "Adaptabilidad tecnológica y aprendizaje continuo",
     "Adherencia en inteligencia artificial",
     "Colaboración efectiva",
     "Gestión del cambio y agilidad organizacional",
     "Pensamiento crítico ante información y resultados"
    ]
   },
   {
    "nombre": "Valores",
    "resto": true
   }
  ],
  "roles": [
   "auto",
   "jefe",
   "colab"
  ]
 },
 "empleados": [
  {
   "CC": "1001065545",
   "ID_PLATAFORMA": "1001065545",
   "NOMBRE": "Leslie Juliette Vasquez Piñeros",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": null,
   "COMP_JEFE": 2.97,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 2.75,
   "VAL_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": 68.8,
   "PUNTAJE_POTENCIAL": 81.2,
   "NOTA_FINAL": 72.5,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 2.75
    },
    "Valores": {
     "jefe": 3.25
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.5
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.25
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.25
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "1001298544",
   "ID_PLATAFORMA": "1001298544",
   "NOMBRE": "Montaño Diaz Natalia",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.64,
   "COMP_JEFE": 2.53,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.64,
   "VAL_ESCALA": 2.89,
   "PUNTAJE_DESEMPENO": 66.0,
   "PUNTAJE_POTENCIAL": 72.2,
   "NOTA_FINAL": 67.9,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 2.4
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 2.688
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.15
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.9
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 2.8
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.7
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.67
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 2.6
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 2.55
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1002923609",
   "ID_PLATAFORMA": "1002923609",
   "NOMBRE": "Sanchez Andres Ovidio",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.89,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.7,
   "VAL_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 96.9,
   "NOTA_FINAL": 93.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 3.65
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1003587773",
   "ID_PLATAFORMA": "1003587773",
   "NOMBRE": "Prieto Rodriguez Laura Milena",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 3.19,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.12,
   "VAL_ESCALA": 3.2,
   "PUNTAJE_DESEMPENO": 78.0,
   "PUNTAJE_POTENCIAL": 80.0,
   "NOTA_FINAL": 78.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.0,
     "jefe": 3.15
    },
    "Valores": {
     "auto": 3.0,
     "jefe": 3.25
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.53
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.27
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.27
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1004370508",
   "ID_PLATAFORMA": "1004370508",
   "NOMBRE": "Laura Marcela Toncel Jiménez",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.61,
   "VAL_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 90.2,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 92.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 3.75,
     "jefe": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.65
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.53
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1005868575",
   "ID_PLATAFORMA": "1005868575",
   "NOMBRE": "Yoiner Andres Carabali Gonzales",
   "CARGO": "ANALISTA DE NOMINA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Nómina",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.29,
   "VAL_ESCALA": 3.35,
   "PUNTAJE_DESEMPENO": 82.3,
   "PUNTAJE_POTENCIAL": 83.8,
   "NOTA_FINAL": 82.7,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.844,
     "jefe": 3.156
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.188
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1005895404",
   "ID_PLATAFORMA": "1005895404",
   "NOMBRE": "Maria del Mar Sanchez Castillo",
   "CARGO": "AUXILIAR DE CONTRATACION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.53,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.53,
   "VAL_ESCALA": 3.65,
   "PUNTAJE_DESEMPENO": 88.2,
   "PUNTAJE_POTENCIAL": 91.2,
   "NOTA_FINAL": 89.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 3.5
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.562
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1006227252",
   "ID_PLATAFORMA": "1006227252",
   "NOMBRE": "Johan Andrey Moncada Perez",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.06,
   "COMP_JEFE": 3.89,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.63,
   "VAL_ESCALA": 3.84,
   "PUNTAJE_DESEMPENO": 90.8,
   "PUNTAJE_POTENCIAL": 95.9,
   "NOTA_FINAL": 92.3,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.95,
     "jefe": 3.8
    },
    "Valores": {
     "auto": 3.188,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.67
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.9
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1007357621",
   "ID_PLATAFORMA": "1007357621",
   "NOMBRE": "Otto Julian Gonzalez Aya",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 4.0,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1007603104",
   "ID_PLATAFORMA": "1007603104",
   "NOMBRE": "Vanessa Leiva Nazarith",
   "CARGO": "AUXILIAR DE INCAPACIDADES",
   "EMPRESA": "PROSERVIS",
   "AREA": "Seguridad Social",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 2.33,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.55,
   "VAL_ESCALA": 2.59,
   "PUNTAJE_DESEMPENO": 63.7,
   "PUNTAJE_POTENCIAL": 64.7,
   "NOTA_FINAL": 64.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.35,
     "jefe": 2.35
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 2.312
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 2.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 2.8
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.67
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 2.6
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.6
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 2.33
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.3
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 2.27
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1007614453",
   "ID_PLATAFORMA": "1007614453",
   "NOMBRE": "Chitiva Rodriguez Ana Maria",
   "CARGO": "GESTOR SERVICIOS DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.56,
   "COMP_JEFE": 3.03,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.06,
   "VAL_ESCALA": 3.22,
   "PUNTAJE_DESEMPENO": 76.5,
   "PUNTAJE_POTENCIAL": 80.6,
   "NOTA_FINAL": 77.7,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.3,
     "jefe": 3.0
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.062
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1010204463",
   "ID_PLATAFORMA": "1010204463",
   "NOMBRE": "Giovanni Alfonso Castro Fonseca",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.03,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.15,
   "VAL_ESCALA": 3.12,
   "PUNTAJE_DESEMPENO": 78.8,
   "PUNTAJE_POTENCIAL": 78.1,
   "NOTA_FINAL": 78.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.55,
     "jefe": 3.05
    },
    "Valores": {
     "auto": 3.625,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.15
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1010208375",
   "ID_PLATAFORMA": "1010208375",
   "NOMBRE": "Peñuelo Barrero Angie Paola",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.57,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 89.2,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 92.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.45,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1012350375",
   "ID_PLATAFORMA": "1012350375",
   "NOMBRE": "Vargas Ramos Lorena Alexandra",
   "CARGO": "DIRECTORA DE OPERACIONES",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": null,
   "COMP_COLAB": 3.82,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 3.78,
   "VAL_ESCALA": 3.89,
   "PUNTAJE_DESEMPENO": 94.6,
   "PUNTAJE_POTENCIAL": 97.2,
   "NOTA_FINAL": 95.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.75,
     "colab": 3.833
    },
    "Valores": {
     "auto": 3.938,
     "colab": 3.812
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.97
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.97
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.91
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.91
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.78
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.76
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "1012433387",
   "ID_PLATAFORMA": "1012433387",
   "NOMBRE": "Michel Steffanne Ruiz Marin",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.64,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.83,
   "VAL_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 95.8,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 96.7,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.55,
     "jefe": 3.9
    },
    "Valores": {
     "auto": 3.75,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1014179589",
   "ID_PLATAFORMA": "1014179589",
   "NOMBRE": "Derly Angelica Velasquez Martinez",
   "CARGO": "ASESOR EN PREVENCION",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.36,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.02,
   "VAL_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 75.5,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 82.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.7,
     "jefe": 2.85
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1016006373",
   "ID_PLATAFORMA": "1016006373",
   "NOMBRE": "Cristian Alexander Rodriguez Chacon",
   "CARGO": "SENIOR SALES EXECUTIVE",
   "EMPRESA": "PROSERVIS",
   "AREA": "Comercial",
   "TIPO_EVAL": "180°",
   "JEFE": "Vanessa Bedoya Malpud",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.1,
   "VAL_ESCALA": 3.51,
   "PUNTAJE_DESEMPENO": 77.5,
   "PUNTAJE_POTENCIAL": 87.8,
   "NOTA_FINAL": 80.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.7,
     "jefe": 2.95
    },
    "Valores": {
     "auto": 3.812,
     "jefe": 3.438
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vanessa Bedoya Malpud",
   "COMPLETO": true
  },
  {
   "CC": "1019026688",
   "ID_PLATAFORMA": "1019026688",
   "NOMBRE": "Gonzalez Caro Jhonatan Enrique",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.89,
   "COMP_JEFE": 3.19,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.28,
   "VAL_ESCALA": 3.4,
   "PUNTAJE_DESEMPENO": 82.0,
   "PUNTAJE_POTENCIAL": 85.0,
   "NOTA_FINAL": 82.9,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.8,
     "jefe": 3.15
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.25
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1023363242",
   "ID_PLATAFORMA": "1023363242",
   "NOMBRE": "Laura Michell Ramos Briñez",
   "CARGO": "AUXILIAR ADMINISTRATIVO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.56,
   "COMP_JEFE": 3.14,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.21,
   "VAL_ESCALA": 3.24,
   "PUNTAJE_DESEMPENO": 80.2,
   "PUNTAJE_POTENCIAL": 80.9,
   "NOTA_FINAL": 80.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.45,
     "jefe": 3.15
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 3.125
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.33
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.15
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.05
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1023952425",
   "ID_PLATAFORMA": "1023952425",
   "NOMBRE": "Gutierrez Suarez Sindy Tatiana",
   "CARGO": "AUXILIAR DE CONTRATACION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.78,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.44,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 86.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 90.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 3.4
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.9
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1024578666",
   "ID_PLATAFORMA": "1024578666",
   "NOMBRE": "Jhon Sebastian Gutierrez Salazar",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 3.0,
   "VAL_ESCALA": 3.0,
   "PUNTAJE_DESEMPENO": 75.0,
   "PUNTAJE_POTENCIAL": 75.0,
   "NOTA_FINAL": 75.0,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 3.0
    },
    "Valores": {
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "1032388508",
   "ID_PLATAFORMA": "1032388508",
   "NOMBRE": "Claudia Lorena Sanchez Daza",
   "CARGO": "LIDER OPERATIVA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.72,
   "COMP_JEFE": 3.86,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.7,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 94.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.5,
     "jefe": 3.75
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1033814989",
   "ID_PLATAFORMA": "1033814989",
   "NOMBRE": "Laura Rocio Valderrama Cepeda",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.25,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.04,
   "VAL_ESCALA": 3.06,
   "PUNTAJE_DESEMPENO": 76.0,
   "PUNTAJE_POTENCIAL": 76.6,
   "NOTA_FINAL": 76.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.2,
     "jefe": 3.0
    },
    "Valores": {
     "auto": 3.312,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.15
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1043128655",
   "ID_PLATAFORMA": "1043128655",
   "NOMBRE": "Laura Vanesa Cantillo Anaya",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.82,
   "VAL_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 95.5,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 96.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.3,
     "jefe": 3.95
    },
    "Valores": {
     "auto": 3.75,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1047416358",
   "ID_PLATAFORMA": "1047416358",
   "NOMBRE": "Francisco Javier Castro Montes",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.38,
   "VAL_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 84.5,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 88.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 3.25
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.812
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1052393652",
   "ID_PLATAFORMA": "1052393652",
   "NOMBRE": "Miguel Angel Bonilla",
   "CARGO": "ANALISTA EN MEDICINA LABORAL",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.53,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.87,
   "VAL_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 96.8,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 97.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.35,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.75,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1061428479",
   "ID_PLATAFORMA": "1061428479",
   "NOMBRE": "Marian Andrea Mina Larrahondo",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.64,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.92,
   "VAL_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 98.0,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 98.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1063143216",
   "ID_PLATAFORMA": "1063143216",
   "NOMBRE": "Lorena Rosa Pinto Correa",
   "CARGO": "ANALISTA SST",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": 3.44,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.18,
   "VAL_ESCALA": 3.99,
   "PUNTAJE_DESEMPENO": 79.5,
   "PUNTAJE_POTENCIAL": 99.7,
   "NOTA_FINAL": 85.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 3.0
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1073173731",
   "ID_PLATAFORMA": "1073173731",
   "NOMBRE": "Diana Liceth Ruiz Camargo",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.86,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.72,
   "VAL_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 93.0,
   "PUNTAJE_POTENCIAL": 99.1,
   "NOTA_FINAL": 94.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 3.75
    },
    "Valores": {
     "auto": 3.812,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1075873983",
   "ID_PLATAFORMA": "1075873983",
   "NOMBRE": "Claudia Milena Medina Salamanca",
   "CARGO": "EJECUTIVO DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.76,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 94.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 95.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 3.7
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1098648394",
   "ID_PLATAFORMA": "1098648394",
   "NOMBRE": "Marian Jurley Urueta Carillo",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.89,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.82,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 95.5,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 96.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 3.8
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1105361400",
   "ID_PLATAFORMA": "1105361400",
   "NOMBRE": "Johan Camilo Garcia Samboni",
   "CARGO": "ANALISTA DE IA Y OPTIMIZACION",
   "EMPRESA": "PROSERVIS",
   "AREA": "TIC",
   "TIPO_EVAL": "180°",
   "JEFE": "Edwar Yesid Cortes Ocampo",
   "COMP_AUTO": 3.86,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.82,
   "VAL_ESCALA": 3.81,
   "PUNTAJE_DESEMPENO": 95.5,
   "PUNTAJE_POTENCIAL": 95.3,
   "NOTA_FINAL": 95.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 3.8
    },
    "Valores": {
     "auto": 3.812,
     "jefe": 3.812
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.75
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.67
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Edwar Yesid Cortes Ocampo",
   "COMPLETO": true
  },
  {
   "CC": "1107070411",
   "ID_PLATAFORMA": "1107070411",
   "NOMBRE": "Evelin Tatiana Sierra Carvajal",
   "CARGO": "EMBAJADOR DE MARCA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.86,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.95,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 98.8,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 99.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.75,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1107076483",
   "ID_PLATAFORMA": "1107076483",
   "NOMBRE": "Lopez Ceron Evelyn Tatiana",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.87,
   "VAL_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 96.8,
   "PUNTAJE_POTENCIAL": 99.4,
   "NOTA_FINAL": 97.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.75,
     "jefe": 3.9
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1107093468",
   "ID_PLATAFORMA": "1107093468",
   "NOMBRE": "Diana Carolina Zuluaga Gonzalez",
   "CARGO": "ANALISTA ADMINISTRATIVO Y DE COMPRAS",
   "EMPRESA": "PROSERVIS",
   "AREA": "Compras",
   "TIPO_EVAL": "180°",
   "JEFE": "Hassan Hernan Quinto Piamba",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 3.4,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 85.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 89.5,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 3.4
    },
    "Valores": {
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Hassan Hernan Quinto Piamba",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "1108934604",
   "ID_PLATAFORMA": "1108934604",
   "NOMBRE": "Guzman Londoño Manuel Adelmo",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.36,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.84,
   "VAL_ESCALA": 3.91,
   "PUNTAJE_DESEMPENO": 96.0,
   "PUNTAJE_POTENCIAL": 97.8,
   "NOTA_FINAL": 96.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.2,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.562,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1110538569",
   "ID_PLATAFORMA": "1110538569",
   "NOMBRE": "Diego Alejandro Henao Molina",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.64,
   "COMP_JEFE": 2.42,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.93,
   "VAL_ESCALA": 2.33,
   "PUNTAJE_DESEMPENO": 73.2,
   "PUNTAJE_POTENCIAL": 58.1,
   "NOTA_FINAL": 68.7,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 2.75
    },
    "Valores": {
     "auto": 3.625,
     "jefe": 2.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 2.4
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 2.33
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 2.33
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.33
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.3
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 2.25
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 2.25
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1111481440",
   "ID_PLATAFORMA": "1111481440",
   "NOMBRE": "Castaño Labrada Melany Alejandra",
   "CARGO": "GESTOR DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.47,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.05,
   "VAL_ESCALA": 3.15,
   "PUNTAJE_DESEMPENO": 76.2,
   "PUNTAJE_POTENCIAL": 78.8,
   "NOTA_FINAL": 77.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.25,
     "jefe": 3.0
    },
    "Valores": {
     "auto": 3.75,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1111738456",
   "ID_PLATAFORMA": "1111738456",
   "NOMBRE": "Linda Nallely Diuza Garces",
   "CARGO": "ANALISTA JURIDICO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Jurídico",
   "TIPO_EVAL": "180°",
   "JEFE": "Daniela Martinez Sanclemente",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 2.97,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.16,
   "VAL_ESCALA": 3.18,
   "PUNTAJE_DESEMPENO": 79.0,
   "PUNTAJE_POTENCIAL": 79.4,
   "NOTA_FINAL": 79.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 2.95
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 2.87
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 2.87
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Daniela Martinez Sanclemente",
   "COMPLETO": true
  },
  {
   "CC": "1113524880",
   "ID_PLATAFORMA": "1113524880",
   "NOMBRE": "Juan David Ospina Macias",
   "CARGO": "AUXILIAR DE SEGURIDAD SOCIAL",
   "EMPRESA": "PROSERVIS",
   "AREA": "Seguridad Social",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 2.95,
   "COMP_JEFE": 2.89,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.78,
   "VAL_ESCALA": 3.2,
   "PUNTAJE_DESEMPENO": 69.4,
   "PUNTAJE_POTENCIAL": 80.0,
   "NOTA_FINAL": 72.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.688,
     "jefe": 2.8
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.95
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.9
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 1.9
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1113630562",
   "ID_PLATAFORMA": "1113630562",
   "NOMBRE": "Luis Hernando Acosta Escobar",
   "CARGO": "GESTOR DE SEGURIDAD",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.89,
   "COMP_JEFE": 3.89,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.82,
   "VAL_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 95.5,
   "PUNTAJE_POTENCIAL": 99.4,
   "NOTA_FINAL": 96.7,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 3.8
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1113648717",
   "ID_PLATAFORMA": "1113648717",
   "NOMBRE": "Ceballos Arce Laura Marcela",
   "CARGO": "ANALISTA DE SEGURIDAD SOCIAL",
   "EMPRESA": "PROSERVIS",
   "AREA": "Seguridad Social",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.64,
   "COMP_JEFE": 2.72,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.92,
   "VAL_ESCALA": 2.89,
   "PUNTAJE_DESEMPENO": 73.0,
   "PUNTAJE_POTENCIAL": 72.2,
   "NOTA_FINAL": 72.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 2.75
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 2.688
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.95
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 2.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.85
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 2.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.65
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 2.53
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1113651007",
   "ID_PLATAFORMA": "1113651007",
   "NOMBRE": "Katherine Michell Ceron Meneses",
   "CARGO": "AUXILIAR DE NOMINA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Nómina",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.72,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.28,
   "VAL_ESCALA": 3.42,
   "PUNTAJE_DESEMPENO": 82.0,
   "PUNTAJE_POTENCIAL": 85.6,
   "NOTA_FINAL": 83.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 3.2
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.312
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.87
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1114899378",
   "ID_PLATAFORMA": "1114899378",
   "NOMBRE": "Fraisury Perea Bolaños",
   "CARGO": "ASESOR EN PREVENCION",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.64,
   "VAL_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 91.0,
   "PUNTAJE_POTENCIAL": 99.4,
   "NOTA_FINAL": 93.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.8,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1115080081",
   "ID_PLATAFORMA": "1115080081",
   "NOMBRE": "Evelin Juranny Velasquez Ardila",
   "CARGO": "DIRECTOR DE GESTION HUMANA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Gestión Humana",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.95,
   "COMP_JEFE": null,
   "COMP_COLAB": 3.72,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 3.88,
   "VAL_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 97.0,
   "PUNTAJE_POTENCIAL": 95.6,
   "NOTA_FINAL": 96.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.913,
     "colab": 3.826
    },
    "Valores": {
     "auto": 4.0,
     "colab": 3.562
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.7
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "1115091913",
   "ID_PLATAFORMA": "1115091913",
   "NOMBRE": "Daniela Correa Villalobos",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.72,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.93,
   "VAL_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 98.2,
   "PUNTAJE_POTENCIAL": 99.1,
   "NOTA_FINAL": 98.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.812,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1121921986",
   "ID_PLATAFORMA": "1121921986",
   "NOMBRE": "Juan Camilo Vargas Vaquiro",
   "CARGO": "AUXILIAR DE CONTRATACION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 4.0,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "11226022",
   "ID_PLATAFORMA": "11226022",
   "NOMBRE": "Bocanegra Rodriguez Jose Elias",
   "CARGO": "GESTOR EN PREVENCION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.42,
   "COMP_JEFE": 3.86,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.67,
   "VAL_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 91.8,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 93.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.35,
     "jefe": 3.75
    },
    "Valores": {
     "auto": 3.5,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.65
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.05
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1130641721",
   "ID_PLATAFORMA": "1130641721",
   "NOMBRE": "Eliana Dorado Huertas",
   "CARGO": "ASESOR EN PREVENCION",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.19,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 79.8,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 85.9,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.55,
     "jefe": 3.1
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1130672960",
   "ID_PLATAFORMA": "1130672960",
   "NOMBRE": "Alejandra Loaiza Arevalo",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.89,
   "VAL_ESCALA": 3.99,
   "PUNTAJE_DESEMPENO": 97.2,
   "PUNTAJE_POTENCIAL": 99.7,
   "NOTA_FINAL": 97.9,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.45,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1140890614",
   "ID_PLATAFORMA": "1140890614",
   "NOMBRE": "Elvis Eduardo Leiva Viloria",
   "CARGO": "EJECUTIVO INTEGRAL",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas, Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.86,
   "COMP_JEFE": 3.79,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.65,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 91.2,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 93.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.75,
     "jefe": 3.625
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.45
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas, Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1143838276",
   "ID_PLATAFORMA": "1143838276",
   "NOMBRE": "Natalia Fajardo David",
   "CARGO": "CONSULTOR DE SELECCION",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vanessa Bedoya Malpud",
   "COMP_AUTO": 3.86,
   "COMP_JEFE": 3.53,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.32,
   "VAL_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 83.0,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 87.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.8,
     "jefe": 3.2
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 3.938
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vanessa Bedoya Malpud",
   "COMPLETO": true
  },
  {
   "CC": "1143861191",
   "ID_PLATAFORMA": "1143861191",
   "NOMBRE": "Yerlin Biviana Viafara Gomez",
   "CARGO": "CONTADOR JUNIOR",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección Administrativa y Financiera",
   "TIPO_EVAL": "180°",
   "JEFE": "Angelica Maria Ramos Popo",
   "COMP_AUTO": null,
   "COMP_JEFE": 2.42,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 2.3,
   "VAL_ESCALA": 2.56,
   "PUNTAJE_DESEMPENO": 57.5,
   "PUNTAJE_POTENCIAL": 64.1,
   "NOTA_FINAL": 59.5,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 2.3
    },
    "Valores": {
     "jefe": 2.562
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.75
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 2.67
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 2.67
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 2.5
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.33
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.25
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 2.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angelica Maria Ramos Popo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "1143868952",
   "ID_PLATAFORMA": "1143868952",
   "NOMBRE": "Lizeth Valencia Caicedo",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 4.0,
   "VAL_ESCALA": 3.58,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 89.4,
   "NOTA_FINAL": 96.8,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.5
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1143996476",
   "ID_PLATAFORMA": "1143996476",
   "NOMBRE": "Paola Andrea Martinez Andrade",
   "CARGO": "ANALISTA DE EXPERIENCIA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Innovación y Desarrollo",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.22,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.78,
   "VAL_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 94.5,
   "PUNTAJE_POTENCIAL": 98.1,
   "NOTA_FINAL": 95.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.9,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.625,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.9
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1144063460",
   "ID_PLATAFORMA": "1144063460",
   "NOMBRE": "Erika Andrea Restrepo Lerma",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.86,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.98,
   "VAL_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 99.5,
   "PUNTAJE_POTENCIAL": 99.1,
   "NOTA_FINAL": 99.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.812,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1144091589",
   "ID_PLATAFORMA": "1144091589",
   "NOMBRE": "Daniel Villaquiran Rosales",
   "CARGO": "ANALISTA DE PREVENCION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.61,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.56,
   "VAL_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 89.0,
   "PUNTAJE_POTENCIAL": 99.4,
   "NOTA_FINAL": 92.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.4,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1144093570",
   "ID_PLATAFORMA": "1144093570",
   "NOMBRE": "Tania Melissa Palacios Montaño",
   "CARGO": "AUXILIAR DE CARTERA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Tesorería y Cartera",
   "TIPO_EVAL": "180°",
   "JEFE": "Hassan Hernan Quinto Piamba",
   "COMP_AUTO": 3.53,
   "COMP_JEFE": 3.67,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.36,
   "VAL_ESCALA": 3.99,
   "PUNTAJE_DESEMPENO": 84.0,
   "PUNTAJE_POTENCIAL": 99.7,
   "NOTA_FINAL": 88.7,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.2,
     "jefe": 3.4
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Hassan Hernan Quinto Piamba",
   "COMPLETO": true
  },
  {
   "CC": "1144144430",
   "ID_PLATAFORMA": "1144144430",
   "NOMBRE": "Brigitte Johana Caicedo Colmenares",
   "CARGO": "AUXILIAR DE FACTURACION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Tesorería y Cartera",
   "TIPO_EVAL": "180°",
   "JEFE": "Hassan Hernan Quinto Piamba",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.56,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.31,
   "VAL_ESCALA": 3.99,
   "PUNTAJE_DESEMPENO": 82.8,
   "PUNTAJE_POTENCIAL": 99.7,
   "NOTA_FINAL": 87.9,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.75,
     "jefe": 3.2
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Hassan Hernan Quinto Piamba",
   "COMPLETO": true
  },
  {
   "CC": "1144151017",
   "ID_PLATAFORMA": "1144151017",
   "NOMBRE": "Juliana Franco Restrepo",
   "CARGO": "COORDINADOR DE INNOVACION Y EXPERIENCIA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Innovación y Desarrollo",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 2.94,
   "COMP_JEFE": null,
   "COMP_COLAB": 3.94,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 3.4,
   "VAL_ESCALA": 3.28,
   "PUNTAJE_DESEMPENO": 85.0,
   "PUNTAJE_POTENCIAL": 81.9,
   "NOTA_FINAL": 84.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.0,
     "colab": 4.0
    },
    "Valores": {
     "auto": 2.875,
     "colab": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.55
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "1144165889",
   "ID_PLATAFORMA": "1144165889",
   "NOMBRE": "Juan David Varela Robayo",
   "CARGO": "EJECUTIVO INTEGRAL",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas, Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 3.93,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.84,
   "VAL_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 96.0,
   "PUNTAJE_POTENCIAL": 98.1,
   "NOTA_FINAL": 96.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.7,
     "jefe": 3.875
    },
    "Valores": {
     "auto": 3.625,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas, Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1151945552",
   "ID_PLATAFORMA": "1151945552",
   "NOMBRE": "Daniela Martinez Sanclemente",
   "CARGO": "DIRECTOR DE RELACIONES LABORALES",
   "EMPRESA": "PROSERVIS",
   "AREA": "Relaciones Laborales",
   "TIPO_EVAL": "360°",
   "JEFE": "Linda Nallely Diuza Garces",
   "COMP_AUTO": 3.08,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 30.0,
    "jefe": 70.0
   },
   "COMP_ESCALA": 3.7,
   "VAL_ESCALA": 3.67,
   "PUNTAJE_DESEMPENO": 92.5,
   "PUNTAJE_POTENCIAL": 91.7,
   "NOTA_FINAL": 92.3,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.0,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.188,
     "jefe": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.92
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.78
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.78
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.7
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.7
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.62
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.62
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Linda Nallely Diuza Garces",
   "COMPLETO": true
  },
  {
   "CC": "1151955609",
   "ID_PLATAFORMA": "1151955609",
   "NOMBRE": "Daniel Steven Castillo Casanova",
   "CARGO": "FISIOTERAPEUTA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.89,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.84,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 96.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 97.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 3.8
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1192778867",
   "ID_PLATAFORMA": "1192778867",
   "NOMBRE": "Stephy Paola Castillo Polo",
   "CARGO": "AUXILIAR DE ATRACCION DE TALENTO HUMANO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.72,
   "COMP_JEFE": 3.06,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.18,
   "VAL_ESCALA": 3.2,
   "PUNTAJE_DESEMPENO": 79.5,
   "PUNTAJE_POTENCIAL": 80.0,
   "NOTA_FINAL": 79.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.5,
     "jefe": 3.1
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.9
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1193547151",
   "ID_PLATAFORMA": "1193547151",
   "NOMBRE": "Mariana Katherine Camargo Cabezas",
   "CARGO": "AUXILIAR ADMINISTRATIVO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.78,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.62,
   "VAL_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 90.5,
   "PUNTAJE_POTENCIAL": 99.4,
   "NOTA_FINAL": 93.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.7,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "1234193805",
   "ID_PLATAFORMA": "1234193805",
   "NOMBRE": "Gineth Lucumi Ortiz",
   "CARGO": "CONTADOR DE IMPUESTOS",
   "EMPRESA": "PROSERVIS",
   "AREA": "Contabilidad",
   "TIPO_EVAL": "180°",
   "JEFE": "Angelica Maria Ramos Popo",
   "COMP_AUTO": 2.78,
   "COMP_JEFE": 3.14,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.93,
   "VAL_ESCALA": 3.24,
   "PUNTAJE_DESEMPENO": 73.2,
   "PUNTAJE_POTENCIAL": 80.9,
   "NOTA_FINAL": 75.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.65,
     "jefe": 3.0
    },
    "Valores": {
     "auto": 2.938,
     "jefe": 3.312
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.27
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.93
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.7
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.35
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angelica Maria Ramos Popo",
   "COMPLETO": true
  },
  {
   "CC": "16727619",
   "ID_PLATAFORMA": "16727619",
   "NOMBRE": "Martin Ortiz Avila",
   "CARGO": "AUXILIAR DE RECEPCION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Innovación y Desarrollo",
   "TIPO_EVAL": "180°",
   "JEFE": "Evelin Juranny Velasquez Ardila",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.14,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.01,
   "VAL_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": 75.2,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": 79.3,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.45,
     "jefe": 2.9
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.438
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.9
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Evelin Juranny Velasquez Ardila",
   "COMPLETO": true
  },
  {
   "CC": "16887962",
   "ID_PLATAFORMA": "16887962",
   "NOMBRE": "Diego Dagua Lerma",
   "CARGO": "CONDUCTOR MENSAJERO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Tesorería y Cartera",
   "TIPO_EVAL": "180°",
   "JEFE": "Hassan Hernan Quinto Piamba",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 2.65,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 66.2,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 76.3,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 2.65
    },
    "Valores": {
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.25
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 1.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Hassan Hernan Quinto Piamba",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "27082937",
   "ID_PLATAFORMA": "27082937",
   "NOMBRE": "Marcela Milena Obando Chamorro",
   "CARGO": "AUXILIAR OPERACIONES",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.61,
   "COMP_JEFE": 3.44,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.12,
   "VAL_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 78.0,
   "PUNTAJE_POTENCIAL": 98.1,
   "NOTA_FINAL": 84.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.4,
     "jefe": 3.05
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.938
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.85
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.05
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "29122420",
   "ID_PLATAFORMA": "29122420",
   "NOMBRE": "Angelica Maria Ramos Popo",
   "CARGO": "CONTADOR(A)",
   "EMPRESA": "PROSERVIS",
   "AREA": "Contabilidad",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": null,
   "COMP_COLAB": 2.67,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 3.27,
   "VAL_ESCALA": 3.38,
   "PUNTAJE_DESEMPENO": 81.8,
   "PUNTAJE_POTENCIAL": 84.4,
   "NOTA_FINAL": 82.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "colab": 2.7
    },
    "Valores": {
     "auto": 3.875,
     "colab": 2.625
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.3
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "29360837",
   "ID_PLATAFORMA": "29360837",
   "NOMBRE": "Paula Andrea Vergara Rincon",
   "CARGO": "GESTOR DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.78,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.93,
   "VAL_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 98.2,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 98.3,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 3.938
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.67
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "30233140",
   "ID_PLATAFORMA": "30233140",
   "NOMBRE": "Luz Marina Jimenez Valencia",
   "CARGO": "BUSINESS DEVELOPMENT SENIOR",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vanessa Bedoya Malpud",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.61,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 3.45,
   "VAL_ESCALA": 3.81,
   "PUNTAJE_DESEMPENO": 86.2,
   "PUNTAJE_POTENCIAL": 95.3,
   "NOTA_FINAL": 88.9,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 3.45
    },
    "Valores": {
     "jefe": 3.812
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.67
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.5
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vanessa Bedoya Malpud",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "31324417",
   "ID_PLATAFORMA": "31324417",
   "NOMBRE": "Catherine Pabon Guzman",
   "CARGO": "COORDINADOR DE AUDITORIA Y PROCESOS",
   "EMPRESA": "PROSERVIS",
   "AREA": "Gestión de Calidad",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.92,
   "COMP_JEFE": null,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 100.0
   },
   "COMP_ESCALA": 3.95,
   "VAL_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 98.8,
   "PUNTAJE_POTENCIAL": 96.9,
   "NOTA_FINAL": 98.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.95
    },
    "Valores": {
     "auto": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.75
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.67
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "31477313",
   "ID_PLATAFORMA": "31477313",
   "NOMBRE": "Ana Milena Moncayo Soscue",
   "CARGO": "AUXILIAR DE PAGOS",
   "EMPRESA": "PROSERVIS",
   "AREA": "Tesorería y Cartera",
   "TIPO_EVAL": "180°",
   "JEFE": "Hassan Hernan Quinto Piamba",
   "COMP_AUTO": 3.11,
   "COMP_JEFE": 3.56,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.15,
   "VAL_ESCALA": 3.86,
   "PUNTAJE_DESEMPENO": 78.8,
   "PUNTAJE_POTENCIAL": 96.6,
   "NOTA_FINAL": 84.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.95,
     "jefe": 3.2
    },
    "Valores": {
     "auto": 3.312,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.9
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.95
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.9
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Hassan Hernan Quinto Piamba",
   "COMPLETO": true
  },
  {
   "CC": "32908161",
   "ID_PLATAFORMA": "32908161",
   "NOMBRE": "Vivian Karina Caballero Reyes",
   "CARGO": "ANALISTA DE PREVENCION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.28,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.43,
   "VAL_ESCALA": 3.89,
   "PUNTAJE_DESEMPENO": 85.8,
   "PUNTAJE_POTENCIAL": 97.2,
   "NOTA_FINAL": 89.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.15,
     "jefe": 3.5
    },
    "Valores": {
     "auto": 3.438,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.87
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1059982581",
   "ID_PLATAFORMA": "346173",
   "NOMBRE": "Darly Ximena Balanta Carabali",
   "CARGO": "ANALISTA EN SEGURIDAD VIAL",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.89,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.14,
   "VAL_ESCALA": 3.68,
   "PUNTAJE_DESEMPENO": 78.5,
   "PUNTAJE_POTENCIAL": 91.9,
   "NOTA_FINAL": 82.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 2.95
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.625
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "1118294713",
   "ID_PLATAFORMA": "348358",
   "NOMBRE": "Pamela Marcela Carreno Salazar",
   "CARGO": "CONSULTOR DE SELECCION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Evelin Juranny Velasquez Ardila",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.64,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.61,
   "VAL_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 90.2,
   "PUNTAJE_POTENCIAL": 93.1,
   "NOTA_FINAL": 91.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.688
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.9
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.67
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Evelin Juranny Velasquez Ardila",
   "COMPLETO": true
  },
  {
   "CC": "66952900",
   "ID_PLATAFORMA": "349184",
   "NOMBRE": "Giovanna Castrillon Lopez",
   "CARGO": "ANALISTA DE NOMINA",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección Administrativa y Financiera",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.16,
   "COMP_JEFE": 3.23,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.12,
   "VAL_ESCALA": 3.32,
   "PUNTAJE_DESEMPENO": 78.1,
   "PUNTAJE_POTENCIAL": 83.1,
   "NOTA_FINAL": 79.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.987,
     "jefe": 3.156
    },
    "Valores": {
     "auto": 3.375,
     "jefe": 3.312
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.6
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.5
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1130655671",
   "ID_PLATAFORMA": "349207",
   "NOMBRE": "Jhon Fredy Romero Solis",
   "CARGO": "DIRECTOR DE NOMINA Y SEGURIDAD SOCIAL",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.53,
   "COMP_JEFE": 1.5,
   "COMP_COLAB": 3.29,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 30.0,
    "jefe": 50.0,
    "colab": 20.0
   },
   "COMP_ESCALA": 2.42,
   "VAL_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": 60.5,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": 69.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.35,
     "jefe": 1.5,
     "colab": 3.325
    },
    "Valores": {
     "auto": 3.75,
     "colab": 3.25
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.75
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.65
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.53
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "1192757313",
   "ID_PLATAFORMA": "349208",
   "NOMBRE": "Jefferson Obando Vente",
   "CARGO": "ESPECIALISTA DE NOMINA Y SEGURIDAD SOCIAL",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": null,
   "COMP_JEFE": 3.08,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 2.85,
   "VAL_ESCALA": 3.38,
   "PUNTAJE_DESEMPENO": 71.2,
   "PUNTAJE_POTENCIAL": 84.4,
   "NOTA_FINAL": 75.2,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 2.85
    },
    "Valores": {
     "jefe": 3.375
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.33
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.33
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.75
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "1111786953",
   "ID_PLATAFORMA": "349209",
   "NOMBRE": "Lina Marcela Jimenez Lopez",
   "CARGO": "ANALISTA DE NOMINA",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.54,
   "COMP_JEFE": 3.06,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.18,
   "VAL_ESCALA": 3.12,
   "PUNTAJE_DESEMPENO": 79.4,
   "PUNTAJE_POTENCIAL": 78.1,
   "NOTA_FINAL": 79.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.468,
     "jefe": 3.104
    },
    "Valores": {
     "auto": 3.625,
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.1
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "52962478",
   "ID_PLATAFORMA": "349210",
   "NOMBRE": "Dora Luz Reyes Grueso",
   "CARGO": "COORDINADOR DE NOMINA",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.61,
   "COMP_JEFE": 2.92,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.03,
   "VAL_ESCALA": 3.09,
   "PUNTAJE_DESEMPENO": 75.8,
   "PUNTAJE_POTENCIAL": 77.2,
   "NOTA_FINAL": 76.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.55,
     "jefe": 2.9
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 2.938
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.55
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 2.93
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "1002457800",
   "ID_PLATAFORMA": "349211",
   "NOMBRE": "Jose Nicolas Avellaneda Castaño",
   "CARGO": "ANALISTA DE NOMINA",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.17,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.28,
   "VAL_ESCALA": 3.32,
   "PUNTAJE_DESEMPENO": 82.1,
   "PUNTAJE_POTENCIAL": 83.1,
   "NOTA_FINAL": 82.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.792,
     "jefe": 3.156
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 3.188
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.15
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.15
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "29104472",
   "ID_PLATAFORMA": "349212",
   "NOMBRE": "Isaura Edery Villada Ascarria",
   "CARGO": "COORDINADOR DE NOMINA",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": null,
   "COMP_JEFE": 2.92,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 2.85,
   "VAL_ESCALA": 3.0,
   "PUNTAJE_DESEMPENO": 71.2,
   "PUNTAJE_POTENCIAL": 75.0,
   "NOTA_FINAL": 72.3,
   "ROLES_DIM": {
    "Competencias": {
     "jefe": 2.85
    },
    "Valores": {
     "jefe": 3.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.33
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 2.67
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación"
  },
  {
   "CC": "1107097103",
   "ID_PLATAFORMA": "349213",
   "NOMBRE": "Edwar Yesid Cortes Ocampo",
   "CARGO": "COORDINADOR DE DESARROLLO",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección Administrativa y Financiera",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": null,
   "COMP_COLAB": 3.99,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 3.84,
   "VAL_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 96.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 96.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.75,
     "colab": 3.975
    },
    "Valores": {
     "auto": 3.75,
     "colab": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.85
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.65
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "1000377101",
   "ID_PLATAFORMA": "349234",
   "NOMBRE": "Ingrid Tatiana Landinez Mogollon",
   "CARGO": "ANALISTA DE COMUNICACIONES",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección Administrativa y Financiera",
   "TIPO_EVAL": "180°",
   "JEFE": "Juliana Franco Restrepo",
   "COMP_AUTO": 3.67,
   "COMP_JEFE": 3.03,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.93,
   "VAL_ESCALA": 3.44,
   "PUNTAJE_DESEMPENO": 73.2,
   "PUNTAJE_POTENCIAL": 85.9,
   "NOTA_FINAL": 77.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 2.75
    },
    "Valores": {
     "auto": 3.688,
     "jefe": 3.375
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.4
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.35
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.33
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.95
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.25
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Juliana Franco Restrepo",
   "COMPLETO": true
  },
  {
   "CC": "1109660091",
   "ID_PLATAFORMA": "349255",
   "NOMBRE": "Juan Felipe Villamizar Garcia",
   "CARGO": "ANALISTA DE DESARROLLO DE SOFTWARE",
   "EMPRESA": "AFFINE",
   "AREA": "Dirección de Operación",
   "TIPO_EVAL": "180°",
   "JEFE": "Edwar Yesid Cortes Ocampo",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.83,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.84,
   "VAL_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 96.0,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 96.4,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "jefe": 3.8
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Edwar Yesid Cortes Ocampo",
   "COMPLETO": true
  },
  {
   "CC": "37862330",
   "ID_PLATAFORMA": "37862330",
   "NOMBRE": "Adriana Grimaldos Aguilar",
   "CARGO": "PSICOLOGO DE ATRACCION Y TALENTO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Selección y Contratación",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.89,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.98,
   "VAL_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 99.5,
   "PUNTAJE_POTENCIAL": 99.4,
   "NOTA_FINAL": 99.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.9,
     "jefe": 4.0
    },
    "Valores": {
     "auto": 3.875,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.95
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.93
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "38550126",
   "ID_PLATAFORMA": "38550126",
   "NOMBRE": "Gina Amanda Toro Henao",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.4,
   "VAL_ESCALA": 3.74,
   "PUNTAJE_DESEMPENO": 85.0,
   "PUNTAJE_POTENCIAL": 93.4,
   "NOTA_FINAL": 87.5,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.6,
     "jefe": 3.35
    },
    "Valores": {
     "auto": 3.938,
     "jefe": 3.688
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.93
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.85
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "38603449",
   "ID_PLATAFORMA": "38603449",
   "NOMBRE": "Anyeline Marin Cardona",
   "CARGO": "AUXILIAR DE NOMINA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Nómina",
   "TIPO_EVAL": "180°",
   "JEFE": "Jhon Fredy Romero Solis",
   "COMP_AUTO": 3.0,
   "COMP_JEFE": 2.94,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.85,
   "VAL_ESCALA": 3.09,
   "PUNTAJE_DESEMPENO": 71.2,
   "PUNTAJE_POTENCIAL": 77.2,
   "NOTA_FINAL": 73.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.85,
     "jefe": 2.85
    },
    "Valores": {
     "auto": 3.188,
     "jefe": 3.062
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.4
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.33
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.13
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 2.85
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.6
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jhon Fredy Romero Solis",
   "COMPLETO": true
  },
  {
   "CC": "52977288",
   "ID_PLATAFORMA": "52977288",
   "NOMBRE": "Yerly Milena Gomez Moreno",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.66,
   "VAL_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 91.5,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 93.3,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.7,
     "jefe": 3.65
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.73
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.6
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.5
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "66863191",
   "ID_PLATAFORMA": "66863191",
   "NOMBRE": "Cristina Truque Rojas",
   "CARGO": "DIRECTOR DE SEGURIDAD Y SALUD EN EL TRABAJO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 3.83,
   "COMP_JEFE": null,
   "COMP_COLAB": 3.94,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 3.78,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 94.5,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 96.1,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.7,
     "colab": 3.9
    },
    "Valores": {
     "auto": 4.0,
     "colab": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.7
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  },
  {
   "CC": "66905599",
   "ID_PLATAFORMA": "66905599",
   "NOMBRE": "Alexandra Perea Camacho",
   "CARGO": "AUXILIAR DE ASEO Y CAFETERIA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Innovación y Desarrollo",
   "TIPO_EVAL": "180°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": null,
   "COMP_JEFE": null,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {},
   "COMP_ESCALA": null,
   "VAL_ESCALA": null,
   "PUNTAJE_DESEMPENO": null,
   "PUNTAJE_POTENCIAL": null,
   "NOTA_FINAL": null,
   "ROLES_DIM": {
    "Competencias": {},
    "Valores": {}
   },
   "INDICADORES": [],
   "COMPETENCIAS": [],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin autoevaluación · sin evaluación del jefe"
  },
  {
   "CC": "66996739",
   "ID_PLATAFORMA": "66996739",
   "NOMBRE": "Marisol Muñoz Velasquez",
   "CARGO": "AUXILIAR DE ASEO Y CAFETERIA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Innovación y Desarrollo",
   "TIPO_EVAL": "180°",
   "JEFE": "Evelin Juranny Velasquez Ardila",
   "COMP_AUTO": 3.19,
   "COMP_JEFE": 3.39,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.91,
   "VAL_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 72.8,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 80.2,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 2.55,
     "jefe": 3.0
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.875
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.3
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.7
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 2.4
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Evelin Juranny Velasquez Ardila",
   "COMPLETO": true
  },
  {
   "CC": "67006494",
   "ID_PLATAFORMA": "67006494",
   "NOMBRE": "Maria Isabel Aguirre Gomez",
   "CARGO": "ASESOR EN PREVENCION",
   "EMPRESA": "PROSERVIS",
   "AREA": "Salud y Seguridad en el Trabajo",
   "TIPO_EVAL": "180°",
   "JEFE": "Cristina Truque Rojas",
   "COMP_AUTO": 3.06,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.48,
   "VAL_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 87.0,
   "PUNTAJE_POTENCIAL": 95.6,
   "NOTA_FINAL": 89.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.0,
     "jefe": 3.6
    },
    "Valores": {
     "auto": 3.125,
     "jefe": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.9
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Cristina Truque Rojas",
   "COMPLETO": true
  },
  {
   "CC": "94460197",
   "ID_PLATAFORMA": "94460197",
   "NOMBRE": "Jorge Asmed Enciso Montealegre",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 2.89,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 2.93,
   "VAL_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": 73.2,
   "PUNTAJE_POTENCIAL": 81.2,
   "NOTA_FINAL": 75.6,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.65,
     "jefe": 2.75
    },
    "Valores": {
     "auto": 4.0,
     "jefe": 3.062
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.47
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 3.2
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.0
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 2.85
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "94506772",
   "ID_PLATAFORMA": "94506772",
   "NOMBRE": "Jhon Jairo Cardenas Cardenas",
   "CARGO": "EJECUTIVO DE SERVICIO",
   "EMPRESA": "PROSERVIS",
   "AREA": "Servicio al Cliente",
   "TIPO_EVAL": "180°",
   "JEFE": "Vargas Ramos Lorena Alexandra",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.53,
   "COMP_COLAB": null,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 20.0,
    "jefe": 80.0
   },
   "COMP_ESCALA": 3.36,
   "VAL_ESCALA": 3.76,
   "PUNTAJE_DESEMPENO": 84.0,
   "PUNTAJE_POTENCIAL": 94.1,
   "NOTA_FINAL": 87.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 3.4,
     "jefe": 3.35
    },
    "Valores": {
     "auto": 3.812,
     "jefe": 3.75
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 3.75
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 3.67
    },
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 3.25
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 3.07
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 3.05
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Vargas Ramos Lorena Alexandra",
   "COMPLETO": true
  },
  {
   "CC": "94524994",
   "ID_PLATAFORMA": "94524994",
   "NOMBRE": "Hassan Hernan Quinto Piamba",
   "CARGO": "COORDINADOR DE FACTURACION Y TESORERIA",
   "EMPRESA": "PROSERVIS",
   "AREA": "Tesorería y Cartera",
   "TIPO_EVAL": "360°",
   "JEFE": "Alvaro Jose Franco Restrepo",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": null,
   "COMP_COLAB": 4.0,
   "ROL3": "Equipo",
   "PESOS_ROL": {
    "auto": 60.0,
    "colab": 40.0
   },
   "COMP_ESCALA": 4.0,
   "VAL_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "ROLES_DIM": {
    "Competencias": {
     "auto": 4.0,
     "colab": 4.0
    },
    "Valores": {
     "auto": 4.0,
     "colab": 4.0
    }
   },
   "INDICADORES": [],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad tecnológica y aprendizaje continuo",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adherencia en inteligencia artificial",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Colaboración efectiva",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Gestión del cambio y agilidad organizacional",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento crítico ante información y resultados",
     "grupo": "Competencias",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Confianza",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Pasión",
     "grupo": "Valores",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Valores",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Alvaro Jose Franco Restrepo",
   "COMPLETO": false,
   "MOTIVO_INCOMPLETO": "sin evaluación del jefe"
  }
 ]
};
