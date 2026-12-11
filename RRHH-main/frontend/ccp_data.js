/**
 * Datos de evaluación CÁMARA DE COMERCIO DE PEREIRA — generado por build_ccp.py
 * Competencias: escala 1 a 4 (en % = nota / 4 × 100). Jefe 60% · Auto 40%.
 * Indicadores (eje X): calificación del jefe de 0 a 100 (tope 100).
 * NOTA_FINAL = 60% indicadores + 40% competencias.
 * COMPLETO = false → falta indicadores o competencias; no se ubica en el 9box.
 */
window.EVAL_CCP = {
 "empresa": "CÁMARA DE COMERCIO DE PEREIRA",
 "medicion": "Evaluación de Desempeño 2026",
 "fuente": "indiccp.xlsx (EVALUACION DESEMPEÑO CCP) · MATRIZ_DE_RELACION_FINAL_CCP_2026.xlsx · feedbackcpp.xlsx",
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
  "nota_texto": "60% ind. + 40% comp.",
  "nota_campo_escala": null,
  "grupos_competencias": [
   {
    "nombre": "Competencias organizacionales",
    "items": [
     "Comunicación efectiva",
     "Integridad",
     "Orientación al servicio",
     "Trabajo colaborativo"
    ]
   },
   {
    "nombre": "Competencias específicas",
    "resto": true
   }
  ],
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
   "CC": "10001253",
   "NOMBRE": "Luis Eduardo Valencia Ballesteros",
   "CARGO": "MENSAJERO",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.1,
   "NOTA_FINAL": 99.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Mensajero",
     "objetivo": "Asegurar que los documentos legales, dinero, equipos o paquetes lleguen en perfecto estado y sin extravíos, protegiendo los activos y la información de la empresa.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Mensajero",
     "objetivo": "Garantizar la distribución oportuna y confiable de la correspondencia y paquetería.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Mensajero",
     "objetivo": "Garantizar que las consignaciones, reclamo de extractos y trámites institucionales se realicen en el día programado,",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "El funcionario se preocupa por cumplir con las necesidades de las diferentes áreas",
     "recomendaciones": "Poder realizar otras actividades cuando no se requiera su desplazamiento para realizar vueltas",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "10006062",
   "NOMBRE": "Juan Diego Rendon Idarraga",
   "CARGO": "DIRECTOR FINANCIERO",
   "AREA": "Financiera",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 99.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director Financiero",
     "objetivo": "Atender consultas o requerimientos desde las diferentes opticas de control interno y Revisoria Fiscal de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Financiero",
     "objetivo": "Atender consultas o requerimientos desde las diferentes opticas de control externo",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Financiero",
     "objetivo": "Controlar la viabilidad financiera de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Financiero",
     "objetivo": "Presentación de información financieras a la junta directiva",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Financiero",
     "objetivo": "Autorización de los movimientos financieros de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "10007454",
   "NOMBRE": "Mauricio Alejandro Valencia Arias",
   "CARGO": "PROFESIONAL 1 SISTEMAS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 95.6,
   "NOTA_FINAL": 96.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Sistemas",
     "objetivo": "Respaldo de información, seguridad y continuidad del negocio.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Sistemas",
     "objetivo": "Gestión, escalamiento y cierre oportuno de fallas de software en plataformas críticas.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Sistemas",
     "objetivo": "Documentación de procesos y construcción de la base de conocimiento",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Aprendizaje",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Al funcionario se le facilita el aprendizaje en todos los temas relacionados con TI para así transmitirlo a sus compañeros.",
     "recomendaciones": null,
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "10011808",
   "NOMBRE": "Jorge Ivan Ramirez Cadavid",
   "CARGO": "PRESIDENTE EJECUTIVO",
   "AREA": "Presidencia",
   "JEFE": "",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": null,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 100.0
   },
   "COMP_ESCALA": 3.97,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 99.2,
   "NOTA_FINAL": 99.7,
   "FUENTE_INDICADORES": "enviado",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Presidente Ejecutivo",
     "objetivo": "Porcentaje de cumplimiento integral del Plan Anual de Trabajo (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "",
   "COMPLETO": true
  },
  {
   "CC": "1002798711",
   "NOMBRE": "Natalia Aguado Alzate",
   "CARGO": "TECNICO OPERATIVO DE REGISTROS PÚBLICOS",
   "AREA": "Registros Públicos",
   "JEFE": "Valentina Osorio Cifuentes",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 98.0,
   "PUNTAJE_POTENCIAL": 99.1,
   "NOTA_FINAL": 98.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "(Certificados especiales sin error / Total de certificados especiales) x 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "(libros de comercio con error / Total libros radicados)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Valentina Osorio Cifuentes",
   "COMPLETO": true
  },
  {
   "CC": "1002853934",
   "NOMBRE": "Maria Camila Reyes Díaz",
   "CARGO": "AUXILIAR ADMINISTRATIVO",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.41,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.71,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 92.7,
   "NOTA_FINAL": 97.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo",
     "objetivo": "% de órdenes de compra, trabajo y contratos públicos reportados dentro del plazo establecido por la entidad.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo",
     "objetivo": "% de publicaciones realizadas sin errores que requieran corrección o anulación por causas atribuibles al colaborador.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo",
     "objetivo": "% de registros de seguimiento actualizados con soportes completos (fecha de reporte, número de orden, observaciones y estado).",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Se resalta la organización y seguimiento de las labores realizadas por la colaboradora y además se resalta el trabajo colaborativo para generar el buen funcionamiento del equipo.",
     "recomendaciones": "La colaboradora debe seguir adquiriendo conocimientos para su crecimiento profesional y personal.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "10032624",
   "NOMBRE": "Alexander Garzon Rodriguez",
   "CARGO": "JEFE DE SISTEMAS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.99,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 99.7,
   "NOTA_FINAL": 99.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Jefe De Sistemas",
     "objetivo": "Ejecución del plan anual de tecnología y automatización de procesos (Modalidad Web)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Sistemas",
     "objetivo": "Gestión de contratos con terceros y evaluación de costo/beneficio en compras",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Sistemas",
     "objetivo": "Liderazgo del talento humano y control de la infraestructura tecnológica",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Análisis de problemas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1004568002",
   "NOMBRE": "Alexandra Velasquez Palacio",
   "CARGO": "ANALISTA DE DESARROLLO REGIONAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 93.3,
   "PUNTAJE_POTENCIAL": 95.6,
   "NOTA_FINAL": 94.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista De Desarrollo Regional",
     "objetivo": "Apoyar la gestión comercial de la Dirección mediante la elaboración de propuestas, cotizaciones y presentaciones para programas, proyectos y convenios.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Desarrollo Regional",
     "objetivo": "Apoyar la gestión administrativa de los programas, proyectos y convenios de la Dirección de Desarrollo Regional, contribuyendo al cumplimiento del PAT y la Adenda.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Desarrollo Regional",
     "objetivo": "Brindar soporte administrativo al proceso comercial de la Dirección, garantizando la actualización oportuna de la información y el seguimiento a clientes y proyectos.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1004671736",
   "NOMBRE": "Jeferson Andrés Rivera Serna",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1004680424",
   "NOMBRE": "Sarha Aya López",
   "CARGO": "PROFESIONAL 1 JURIDICO",
   "AREA": "Jurídica de Registros",
   "JEFE": "Sara Díaz Gómez",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.74,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 93.6,
   "NOTA_FINAL": 91.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Juridico",
     "objetivo": "Cumplir oportunamente con los términos legales en los trámites de los Registros Públicos.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Juridico",
     "objetivo": "Brindar una atención al usuario oportuna, eficiente y de calidad, asegurando el cumplimiento de los estándares de servicio definidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sara Díaz Gómez",
     "cc_evaluador": "1088296258",
     "rol": "Jefe",
     "aspectos": "Fortalezas: amabilidad paciencia, buena orientación al usuario, comunicación asertiva, responsabilidad, conocimiento de los procesos, trabajo en equipo",
     "recomendaciones": "Demuestra compromiso con la calidad, sin embargo, esto hace que sus estudios sean un poco mas minuciosos",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sara Díaz Gómez",
   "COMPLETO": true
  },
  {
   "CC": "1004680904",
   "NOMBRE": "Luisa Maria Chica Mejía",
   "CARGO": "AUXILIAR DE COMPRAS 2",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 2.81,
   "COMP_JEFE": 3.06,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.96,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 74.1,
   "NOTA_FINAL": 87.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Compras 2",
     "objetivo": "% de proveedores creados con expediente completo y documentación validada antes de su activación.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Compras 2",
     "objetivo": "% de órdenes enviadas correctamente al proveedor a través del correo automático de JSP7 una vez generadas.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Compras 2",
     "objetivo": "% de órdenes de compra y trabajo generadas en un tiempo máximo de 4 horas después de contar con la requisición firmada por Contabilidad.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.15
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.15
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 2.75
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.5
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 2.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1004733889",
   "NOMBRE": "Nicolas López Gutierrez",
   "CARGO": "DISEÑADOR GRÁFICO",
   "AREA": "Diseño de Experiencias",
   "JEFE": "Nicolas Correa Murcia",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.84,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.1,
   "NOTA_FINAL": 98.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Diseñador Gráfico",
     "objetivo": "Garantizar el desarrollo oportuno de las piezas gráficas requeridas por las diferentes áreas de la Cámara de Comercio mediante la producción de material gráfico de alta calidad, contribuyendo al cumplimiento de los objetivos institucionales y al fortalecimiento de la comunicación organizacional.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Diseñador Gráfico",
     "objetivo": "Desarrollar desde cero conceptos creativos para eventos, campañas, ferias y proyectos estratégicos de la organización, construyendo sistemas visuales innovadores, coherentes con la identidad institucional y alineados con los objetivos de comunicación, que fortalezcan el posicionamiento de la Cámara de Comercio y sus iniciativas.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Diseñador Gráfico",
     "objetivo": "Acompañar estratégicamente el desarrollo de programas, proyectos y campañas institucionales mediante la creación de piezas y recursos de comunicación, proponiendo soluciones creativas e innovadoras que potencien la experiencia de los públicos, fortalezcan el posicionamiento institucional y generen valor para la organización.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Diseñador Gráfico",
     "objetivo": "Garantizar la entrega oportuna de las solicitudes de diseño, asegurando el cumplimiento de los tiempos establecidos por el área y contribuyendo a la eficiencia de los procesos institucionales.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Innovación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Nicolas Correa Murcia",
     "cc_evaluador": "1088283987",
     "rol": "Jefe",
     "aspectos": "Su forma de generar soluciones a retos de forma fresca y diferente, siempre serán bien recibidos, esto lo permite destacar y avanzar en la institución",
     "recomendaciones": "Pensar en el equipo, en reconocer errores y encontrar la solución en conjunto",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Nicolas Correa Murcia",
   "COMPLETO": true
  },
  {
   "CC": "1004738921",
   "NOMBRE": "Sara Henao San Martin",
   "CARGO": "PROFESIONAL 2 DE DESARROLLO REGIONAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.25,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.68,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 92.0,
   "NOTA_FINAL": 96.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 2 De Desarrollo Regional",
     "objetivo": "Brindar apoyo técnico y administrativo para la ejecución de programas, proyectos y convenios de la Dirección.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 2 De Desarrollo Regional",
     "objetivo": "Elaborar oportunamente conceptos jurídicos, documentos contractuales e informes requeridos para la ejecución de programas y convenios.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 2 De Desarrollo Regional",
     "objetivo": "Administrar y mantener actualizada la documentación, expedientes y soportes de los programas y convenios conforme a los procedimientos institucionales.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1004739251",
   "NOMBRE": "Laura Catalina Arce Leon",
   "CARGO": "AUXILIAR DE BIENESTAR",
   "AREA": "Gestión Humana",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.22,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.39,
   "PUNTAJE_DESEMPENO": 76.7,
   "PUNTAJE_POTENCIAL": 84.8,
   "NOTA_FINAL": 79.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Bienestar",
     "objetivo": "Garantizar la ejecución de las 8 actividades de bienestar en el año",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Bienestar",
     "objetivo": "Garantizar el envio de los correos 20 sobre las actividades de bienestar y celebraciones especiales",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Bienestar",
     "objetivo": "Garantizar que los cupos destinados para las actividades del club chiquitines bienestar sean aprovechados al máximo mediante difusión, confirmación y recordatorios efectivos #inscritos / # participantes.",
     "calificacion": 70.0,
     "pct": 70.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.35
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.2
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Aristizabal Ospina",
     "cc_evaluador": "75108181",
     "rol": "Jefe",
     "aspectos": "cuenta con buena diposición para desarrolllar las tareas que se le encomiendan.",
     "recomendaciones": "le falta iniciativa para proponer cosas nuevas y capacidad de reinventarse dentro de sus actividades",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1004754540",
   "NOMBRE": "Miguel Angel Nieto Ramirez",
   "CARGO": "TÉCNICO OPERATIVO 1 DE REGISTROS PÚBLICOS",
   "AREA": "Registros",
   "JEFE": "Valentina Osorio Cifuentes",
   "COMP_AUTO": 3.44,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.7,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 92.5,
   "NOTA_FINAL": 97.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Solicitudes de medidas cautelares / Total de medidas cautelares asignadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Certificados especiales sin error / Total de certificados especiales) x 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(libros de comercio con error / Total libros radicados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Trámites revisados / Total de trámites asignados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Trámites RUES con error / Total trámites RUES enviados)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Valentina Osorio Cifuentes",
   "COMPLETO": true
  },
  {
   "CC": "1004779317",
   "NOMBRE": "Sofia Cañaveral López",
   "CARGO": "ANALISTA DE COMERCIO EXTERIOR",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Maria Alejandra Gil Agudelo",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 98.9,
   "PUNTAJE_POTENCIAL": 93.1,
   "NOTA_FINAL": 96.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Seguimiento a empresas asesoradas",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Empresas que desarrollan un plan, exportan o importan con acompañamiento",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Realización de eventos y/o agendas internacionales",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Reporte de ventas realizadas y proyectadas por los empresarios atendidos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Cumplimiento con los requisitos de certificación de la cámara de comercio de pereira",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Cumplimiento con el ínidice de satisfacción de los empresarios atendidos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Cumplimiento con el PAT",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Asistencia y participación activa en ferias y eventos cámara",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Comercio Exterior",
     "objetivo": "Cumplimiento con lineamientos y procesos de la cámara",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Maria Alejandra Gil Agudelo",
     "cc_evaluador": "1088340027",
     "rol": "Jefe",
     "aspectos": "Es una persona muy activa y dispuesta a apoyar en las diferentes actividades que surjan dentro de la institución demostrando resiliencia, compromiso y responsabilidad. Siempre apoya todas las áreas de la empresa en las diferentes eventualidades que puedan surgir y la mayoría del tiempo está un paso adelante, anticipándose a los hechos para que todo salga bien.",
     "recomendaciones": "Se sugiere una mejora en la actitud al momento de comunicarle que algo esta incompleto o que requiere una mejoría o no se ha realizado, a pesar de que no es algo grave, aceptar la retroalimentación para mejorar los procesos es importante.",
     "fecha": "2026-11-18",
     "acciones": []
    }
   ],
   "REPORTA_A": "Maria Alejandra Gil Agudelo",
   "COMPLETO": true
  },
  {
   "CC": "1004789602",
   "NOMBRE": "Brian Yulian Grajales Giraldo",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1005890714",
   "NOMBRE": "Mariana Cortes Florez",
   "CARGO": "AUXILIAR DE AFILIADO PREFERENCIAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Natalia Gomez Bedoya",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 98.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Afiliado Preferencial",
     "objetivo": "Apoyar la ejecución de las actividades del PAT y los programas del Centro de Desarrollo Empresarial.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Afiliado Preferencial",
     "objetivo": "Mantener actualizadas las bases de datos, expedientes y registros de los programas.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Afiliado Preferencial",
     "objetivo": "Brindar apoyo administrativo y logístico en la atención de usuarios y ejecución de actividades institucionales.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Aprendizaje",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Gomez Bedoya",
     "cc_evaluador": "1088002894",
     "rol": "Jefe",
     "aspectos": "Se destaca su compromiso, responsabilidad, disposición y actitud colaborativa. Su apoyo, iniciativa y sentido de pertenencia contribuyen al cumplimiento de los objetivos del área y al buen trabajo en equipo.",
     "recomendaciones": "Continuar fortaleciendo su autonomía, iniciativa, organización y capacidad de anticiparse a las necesidades del área, manteniendo siempre su disposición y compromiso",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Gomez Bedoya",
   "COMPLETO": true
  },
  {
   "CC": "1006292382",
   "NOMBRE": "Johana Nayelith Durán Gomez",
   "CARGO": "ANALISTA DE CONTABILIDAD",
   "AREA": "Financiera",
   "JEFE": "Julian Andrés Tabarquino Mapura",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.86,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 96.6,
   "NOTA_FINAL": 97.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Realizar la causación de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Realizar el tratamiento tributario de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Realizar control contable sobre los hechos economicos de la entidad (Contratos, convenios, legalizaciones, anticipos, inversiones, cartera,etc)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Emitir informes solicitados por el jefe de contabilidad y/o director financiero",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Julian Andrés Tabarquino Mapura",
     "cc_evaluador": "1088244163",
     "rol": "Jefe",
     "aspectos": "como fortaleza, el  cuidado que tiene para realizar los informes, causaciones utilización de herramientas tecnológicas",
     "recomendaciones": "Ayudarle a las áreas frente a mejoramiento continuo de los procesos",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Julian Andrés Tabarquino Mapura",
   "COMPLETO": true
  },
  {
   "CC": "1007386579",
   "NOMBRE": "Cristian Alberto Ramirez Perez",
   "CARGO": "AUXILIAR DE MANTENIMIENTO",
   "AREA": "Administrativo",
   "JEFE": "Diego Fernando Ospina Giraldo",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 99.5,
   "NOTA_FINAL": 99.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento",
     "objetivo": "Cumplir con el cronograma de mantenimento preventivo y correctivo locativo de la sede principal y sus sedes ( # pro./ # ejecutado)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento",
     "objetivo": "cumplir con los montajes de las diferentes ferias y actividades de la camara de comercio (moviliario e instalaciones electricas)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento",
     "objetivo": "Cumplir con el cronograma de mantenimento preventivo y correctivo de los activos de la sede principal y sus sedes ( # pro./ # ejecutado)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Diego Fernando Ospina Giraldo",
   "COMPLETO": true
  },
  {
   "CC": "1007686847",
   "NOMBRE": "Luisa Fernanda Bermudez García",
   "CARGO": "AUXILIAR DE RADICACIÓN Y ARCHIVO",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 2.97,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.44,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 85.9,
   "NOTA_FINAL": 94.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Gestionar la recepción, radicación, distribución y despacho de la correspondencia de la entidad, asegurando el cumplimiento de los procedimientos establecidos y los tiempos definidos para cada trámite",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Garantizar el registro oportuno y correcto de la información relacionada con radicaciones, guías de despacho, comprobantes de entrega, devoluciones y demás soportes en Docxflow y en los controles establecidos por la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Apoyar los procesos de gestion documental y la recepción de evidencias de las ordendes de compra verificando su pertinencia y veracidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Cumplir con el 100% de los procesos archivísticos programados y mantener actualizados el 100% de los instrumentos archivísticos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Ejecutar al menos el 95% de las actividades definidas en el plan de fortalecimiento de la gestión documental electrónica y la estrategia de Cero Papel implementando estrategias de gestión documental electrónica y de la política de Cero Papel, promoviendo la optimización de los procesos documentales mediante el uso eficiente del aplicativo Docxflow y demás herramientas tecnológicas de la Entidad.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Realizar seguimiento y acompañamiento a las diferentes áreas para garantizar la correcta aplicación de las Tablas de Retención Documental (TRD), promoviendo el cumplimiento de los lineamientos archivísticos institucionales y la mejora continua de los procesos, lograr que al menos el 95 % de las áreas cumplan con la aplicación de las TRD y las directrices de gestión documental.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Administrar el archivo físico y digital de la entidad mediante la correcta aplicación de las Tablas de Retención Documental (TRD), asegurando la organización, conservación, digitalización, transferencias documentales y disponibilidad de la información, preservando su integridad y confidencialidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Atender oportunamente al menos el 98% de las solicitudes documentales dentro de los tiempos definidos por la entidad, manteniendo un nivel de satisfacción de los usuarios internos igual o superior al 95%, cuando aplique",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Mantener actualizados los archivos físicos y digitales de la entidad, garantizando el registro oportuno de la información y la disponibilidad de los documentos para consulta, Mantener actualizado el 100% de los registros documentales asignados a ella",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.5
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Se resalta el compromiso con las actividades realizada y el conocimiento de todo el proceso archivistico de la Cámara para facilitar las solicitudes internas de la institución.  Ademas su compromiso con el equipo en actividades del grupo.",
     "recomendaciones": "La funcionaria debe seguir adquiriendo sus conocimientos en los temas administrativos para fortalecer sus actividades.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1007729172",
   "NOMBRE": "Lorenzo Velasquez Olarte",
   "CARGO": "OFICIAL DE PROTECCIÓN DE DATOS Y JURÍDICO EXPO",
   "AREA": "Secretaría General",
   "JEFE": "Laura Castaño Galeano",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.91,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.8,
   "NOTA_FINAL": 99.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Oficial De Protección De Datos Y Jurídico Expo",
     "objetivo": "Porcentaje de obligaciones legales cumplidas dentro del término establecido.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Oficial De Protección De Datos Y Jurídico Expo",
     "objetivo": "Porcentaje de registros y reportes actualizados dentro de los plazos establecidos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Oficial De Protección De Datos Y Jurídico Expo",
     "objetivo": "Una capacitación en tratamiento de de datos personales",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Laura Castaño Galeano",
     "cc_evaluador": "1088336896",
     "rol": "Jefe",
     "aspectos": "Se reconoce su actitud proactiva, la atención al detalle y la seriedad con la que asume sus funciones.",
     "recomendaciones": "Como oportunidad de mejora, se sugiere continuar fortaleciendo las habilidades para el manejo del estrés.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Laura Castaño Galeano",
   "COMPLETO": true
  },
  {
   "CC": "1010018858",
   "NOMBRE": "Sofia Duque Aristizabal",
   "CARGO": "COORDINADOR DE COMUNICACIONES PRESIDENCIA",
   "AREA": "Comunicaciones",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.59,
   "COMP_JEFE": 3.62,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.61,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 90.3,
   "NOTA_FINAL": 96.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador De Comunicaciones Presidencia",
     "objetivo": "Planear y ejecutar la parrilla de contenido para las redes sociales y canales digitales de la Presidencia Ejecutiva. Por mes",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comunicaciones Presidencia",
     "objetivo": "⁠Realizar el cubrimiento digital y de acompañamiento de eventos, actividades institucionales y agenda del Presidente Ejecutivo. Por mes",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.35
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1010080832",
   "NOMBRE": "Yhony Esteban Jaramillo Henao",
   "CARGO": "AUXILIAR DE MANTENIMIENTO Y LOGÍSTICO EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Natalia Marin Cano",
   "COMP_AUTO": 3.53,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.7,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 92.5,
   "NOTA_FINAL": 91.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR LA EJECUCIÓN OPORTUNA Y EFICIENTE DE LAS ACTIVIDADES LOGÍSTICAS DE MONTAJE, DESARROLLO Y DESMONTAJE DE LOS EVENTOS, ASEGURANDO EL CUMPLIMIENTO DE LA PROGRAMACIÓN, LOS REQUERIMIENTOS DEL CLIENTE Y LAS CONDICIONES OPERATIVAS DEFINIDAS PARA CADA EVENTO.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR QUE LA INFRAESTRUCTURA, LOS ESPACIOS, EL MOBILIARIO Y LOS EQUIPOS ASIGNADOS PARA LOS EVENTOS SE ENCUENTREN EN CONDICIONES ÓPTIMAS ANTES, DURANTE Y DESPUÉS DE SU EJECUCIÓN, MEDIANTE LA ATENCIÓN OPORTUNA DE REQUERIMIENTOS LOGÍSTICOS Y DE MANTENIMIENTO BÁSICO.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES SOBRE ACTIVOS, MOBILIARIO, EQUIPOS, HERRAMIENTAS E INSUMOS ASIGNADOS PARA LA OPERACIÓN LOGÍSTICA, MEDIANTE EL ADECUADO REGISTRO, CUSTODIA, INVENTARIO, ALMACENAMIENTO Y REPORTE OPORTUNO DE NOVEDADES, ASEGURANDO SU DISPONIBILIDAD Y CORRECTO ESTADO PARA LA EJECUCIÓN DE LOS EVENTOS.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Marin Cano",
     "cc_evaluador": "1086279810",
     "rol": "Jefe",
     "aspectos": "Como oportunidad de mejora, se recomienda fortalecer la autonomía y la seguridad en la toma de decisiones, procurando resolver de manera independiente aquellas situaciones que estén dentro de sus responsabilidades y que no requieran la validación de su jefe inmediato. Asimismo, es importante desarrollar mayores habilidades para gestionar situaciones difíciles con los clientes, especialmente cuando no están de acuerdo o no desean seguir las indicaciones establecidas, buscando mantener una comunicación asertiva, manejar adecuadamente las diferencias y encontrar soluciones que permitan avanzar sin afectar el desarrollo del evento ni la calidad del servicio.",
     "recomendaciones": "Como oportunidad de mejora, se recomienda fortalecer la disposición y proactividad para apoyar las actividades de mantenimiento y reparación que se requieran, procurando tener una mayor iniciativa y disponibilidad cuando se presenten estas necesidades. Esto permitirá atender oportunamente los requerimientos, contribuir al buen estado de las instalaciones y garantizar el adecuado desarrollo de las actividades del Centro de Convenciones.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Marin Cano",
   "COMPLETO": true
  },
  {
   "CC": "10132208",
   "NOMBRE": "Javier Rendon Garcia",
   "CARGO": "ORIENTADOR DE SERVICIOS",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Natalia Marin Cano",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.84,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 95.9,
   "NOTA_FINAL": 92.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Orientador De Servicios",
     "objetivo": "GARANTIZAR LA ADECUADA ORIENTACIÓN Y ATENCIÓN A LOS USUARIOS, VISITANTES Y CONTRATISTAS DEL CENTRO DE CONVENCIONES, BRINDANDO INFORMACIÓN CLARA Y OPORTUNA SOBRE LOS EVENTOS, SERVICIOS Y UBICACIÓN DE LAS DIFERENTES ÁREAS, CONTRIBUYENDO A UNA ATENCIÓN EFICIENTE Y ORGANIZADA.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Orientador De Servicios",
     "objetivo": "GARANTIZAR EL CUMPLIMIENTO DE LOS CONTROLES DE INGRESO AL CENTRO DE CONVENCIONES MEDIANTE LA VALIDACIÓN DE LA DOCUMENTACIÓN REQUERIDA PARA CONTRATISTAS, EL REGISTRO DE INGRESOS Y SALIDAS, LA AUTORIZACIÓN DE ACCESOS Y EL CUMPLIMIENTO DE LOS PROCEDIMIENTOS ESTABLECIDOS PARA EL INGRESO DE PERSONAL Y VEHÍCULOS.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Orientador De Servicios",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES OPERATIVOS Y DE SEGURIDAD MEDIANTE LA REALIZACIÓN DE RECORRIDOS PERIMETRALES, EL MONITOREO DE CÁMARAS DE VIGILANCIA, EL REPORTE OPORTUNO DE NOVEDADES, EL APOYO A LAS ACTIVIDADES DE SEGURIDAD Y SALUD EN EL TRABAJO Y LA CORRECTA ADMINISTRACIÓN DE LAS BITÁCORAS Y REGISTROS OPERATIVOS, CONTRIBUYENDO A LA SEGURIDAD Y ADECUADA OPERACIÓN DEL CENTRO DE CONVENCIONES.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Aprendizaje",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Marin Cano",
     "cc_evaluador": "1086279810",
     "rol": "Jefe",
     "aspectos": "Se destaca de Javier su disposición permanente para ayudar, acompañar y orientar a las demás personas. Es una persona colaboradora, comprometida y siempre dispuesta a compartir sus conocimientos y brindar apoyo cuando se requiere. Su actitud de servicio, liderazgo y capacidad para guiar al equipo representan un aporte muy valioso para el desarrollo de las actividades y el cumplimiento de los objetivos. Se reconoce especialmente su calidad humana y su disposición para contribuir al crecimiento y buen desempeño de sus compañeros.",
     "recomendaciones": "Como oportunidad de mejora, se recomienda fortalecer la autonomía y la seguridad en la toma de decisiones, procurando resolver de manera independiente aquellas situaciones que estén dentro de sus responsabilidades y que no requieran la validación de su jefe inmediato. Asimismo, es importante desarrollar mayores habilidades para gestionar situaciones difíciles con los clientes, especialmente cuando no están de acuerdo o no desean seguir las indicaciones establecidas, buscando mantener una comunicación asertiva, manejar adecuadamente las diferencias y encontrar soluciones que permitan avanzar sin afectar el desarrollo del evento ni la calidad del servicio.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Marin Cano",
   "COMPLETO": true
  },
  {
   "CC": "10144974",
   "NOMBRE": "Jose Wuilmar Bedoya Ocampo",
   "CARGO": "AUXILIAR LOGÍSTICO Y DE TAQUILLA",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.79,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.7,
   "NOTA_FINAL": 97.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar Logístico Y De Taquilla",
     "objetivo": "Proveer los equipos y elementos solicitados de acuerdo con los requerimientos y la programación de eventos del Área Cultural.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Logístico Y De Taquilla",
     "objetivo": "Verificar el correcto funcionamiento de los equipos y elementos instalados antes y durante el evento.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Logístico Y De Taquilla",
     "objetivo": "Cuidar las instalaciones y bienes asignados al Área Cultural, realizando revisiones periódicas e informando al jefe inmediato sobre las novedades identificadas.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1053805412",
   "NOMBRE": "Sebastian Rincon Valencia",
   "CARGO": "PROFESIONAL 2 JURÍDICO",
   "AREA": "Jurídica de Registros",
   "JEFE": "Sara Díaz Gómez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 97.0,
   "NOTA_FINAL": 92.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 2 Jurídico",
     "objetivo": "Cumplir oportunamente con los términos legales en los trámites de los Registros Públicos.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 2 Jurídico",
     "objetivo": "Brindar una atención al usuario oportuna, eficiente y de calidad, asegurando el cumplimiento de los estándares de servicio definidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sara Díaz Gómez",
     "cc_evaluador": "1088296258",
     "rol": "Jefe",
     "aspectos": "Se destaca por su compromiso, responsabilidad y sentido de pertenencia hacia la organización, Propone ideas que contribuyen al mejoramiento de los procesos.",
     "recomendaciones": null,
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sara Díaz Gómez",
   "COMPLETO": true
  },
  {
   "CC": "1053821915",
   "NOMBRE": "Yassin Salam Vallejo Olmos",
   "CARGO": "PROFESIONAL 2 ESTRUCTURADOR 1",
   "AREA": "Planeación",
   "JEFE": "Hellman David Camargo López",
   "COMP_AUTO": 3.06,
   "COMP_JEFE": 3.38,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": 73.3,
   "PUNTAJE_POTENCIAL": 81.2,
   "NOTA_FINAL": 76.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 2 Estructurador 1",
     "objetivo": "Formular proyectos estratégicos conforme a la metodología institucional, incorporando alcance, presupuesto, cronograma, aliados, riesgos e indicadores.",
     "calificacion": 60.0,
     "pct": 60.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 2 Estructurador 1",
     "objetivo": "Mantener actualizada la matriz de estructuración y seguimiento de proyectos a cargo, con avances, alertas, soportes y estado de gestión.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 2 Estructurador 1",
     "objetivo": "Elaborar documentos técnicos para convenios, convocatorias y alianzas requeridos por la Dirección de Planeación dentro de los plazos definidos.",
     "calificacion": 70.0,
     "pct": 70.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.5
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.35
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.9
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 2.9
    },
    {
     "nombre": "Análisis de problemas",
     "grupo": "Competencias Especificas",
     "puntaje": 2.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Hellman David Camargo López",
     "cc_evaluador": "1094939568",
     "rol": "Jefe",
     "aspectos": "Es una persona responsable, respetuosa y trabajadora, su principal virtud es su orientación al servicio",
     "recomendaciones": "Debe mejorar su confianza y comunicación",
     "fecha": "2026-11-18",
     "acciones": []
    }
   ],
   "REPORTA_A": "Hellman David Camargo López",
   "COMPLETO": true
  },
  {
   "CC": "1060654602",
   "NOMBRE": "Santiago Hurtado Echeverry",
   "CARGO": "PROFESIONAL 1 JURIDICO",
   "AREA": "Jurídica de Registros",
   "JEFE": "Sara Díaz Gómez",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.87,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 96.7,
   "NOTA_FINAL": 92.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Juridico",
     "objetivo": "Cumplir oportunamente con los términos legales en los trámites de los Registros Públicos.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Juridico",
     "objetivo": "Brindar una atención al usuario oportuna, eficiente y de calidad, asegurando el cumplimiento de los estándares de servicio definidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sara Díaz Gómez",
     "cc_evaluador": "1088296258",
     "rol": "Jefe",
     "aspectos": "Se caracteriza por su organización y cumplimiento de las actividades asignadas, es receptivo y siempre tiene una buena disposición",
     "recomendaciones": "Desarrollar mayor independencia",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sara Díaz Gómez",
   "COMPLETO": true
  },
  {
   "CC": "1061625459",
   "NOMBRE": "David Cardona Mesa",
   "CARGO": "PROFESIONAL DE CONTROL INTERNO EXPOFUTURO",
   "AREA": "Control Interno, Servicio al Cliente y Calidad",
   "JEFE": "Sandra Milena Zuluaga Ocampo",
   "COMP_AUTO": 3.68,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.83,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 95.8,
   "NOTA_FINAL": 92.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional De Control Interno Expofuturo",
     "objetivo": "% de auditorías y seguimientos ejecutados frente a los programados.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Control Interno Expofuturo",
     "objetivo": "% de cumplimiento de planes de mejoramiento dentro de los plazos establecidos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Control Interno Expofuturo",
     "objetivo": "% de informes entregados dentro de los tiempos definidos.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.87
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Análisis de problemas",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sandra Milena Zuluaga Ocampo",
     "cc_evaluador": "1088260018",
     "rol": "Jefe",
     "aspectos": "Es un colaborador que escucha activamente, muy propositivo y una persona con una muy buena actitud ante las solicitud y/o directrices dadas desde la dirección.",
     "recomendaciones": "Mi recomendación es frente a la redacción y ortografía de los informes solicitados.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sandra Milena Zuluaga Ocampo",
   "COMPLETO": true
  },
  {
   "CC": "1065643533",
   "NOMBRE": "Yurivep Garcia",
   "CARGO": "ASESOR DE REGISTROS SEDES",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.9,
   "NOTA_FINAL": 99.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Resultado obtenido / Meta asignada) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Inscripciones sin errores / Total de inscripciones realizadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1082906232",
   "NOMBRE": "Luis Fernando Ruiz Rojas",
   "CARGO": "ANALISTA ADMINISTRATIVO DE SERVICIOS EMPRESARIALES",
   "AREA": "Servicios Empresariales",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 93.1,
   "NOTA_FINAL": 97.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista Administrativo De Servicios Empresariales",
     "objetivo": "Garantizar el 100% de la gestión oportuna de los procesos administrativos requeridos para la ejecución de los eventos del área de Servicios Empresariales, incluyendo la elaboración y radicación de solicitudes, órdenes de compra, requerimientos internos, contratos, solicitudes de crédito y demás trámites administrativos, cumpliendo los tiempos establecidos y evitando retrasos que afecten la operación de los eventos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Administrativo De Servicios Empresariales",
     "objetivo": "Garantizar el 100% de la facturación oportuna de las ventas generadas por el equipo comercial, manteniendo actualizado el estado de cartera y realizando seguimiento permanente a los vencimientos mediante la emisión de alertas oportunas a los asesores comerciales, con el fin de contribuir al cumplimiento de un recaudo mínimo del 95% de la cartera del área",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Administrativo De Servicios Empresariales",
     "objetivo": "Garantizar la elaboración y entrega oportuna del 100% de los informes, reportes e indicadores de gestión solicitados por la Dirección Comercial, asegurando la confiabilidad, consistencia y actualización permanente de la información relacionada con ventas, facturación, cartera y resultados del área, contribuyendo a una adecuada toma de decisiones..",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.5
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1086279810",
   "NOMBRE": "Natalia Marin Cano",
   "CARGO": "JEFE ADMINISTRATIVO Y FINANCIERO EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Carlos Rafael Gonzalez Mariño",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.87,
   "PUNTAJE_DESEMPENO": 93.3,
   "PUNTAJE_POTENCIAL": 96.7,
   "NOTA_FINAL": 94.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Jefe Administrativo Y Financiero Expofuturo",
     "objetivo": "GARANTIZAR EL CUMPLIMIENTO DEL PRESUPUESTO DE GASTOS DEL CENTRO DE CONVENCIONES.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe Administrativo Y Financiero Expofuturo",
     "objetivo": "MAXIMIZAR LA RENTABILIDAD DEL CENTRO DE CONVENCIONES MEDIANTE LA ADMINISTRACIÓN EFICIENTE DE LOS RECURSOS.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe Administrativo Y Financiero Expofuturo",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES ADMINISTRATIVOS Y FINANCIEROS QUE SOPORTAN LA OPERACIÓN DEL CENTRO DE CONVENCIONES, MEDIANTE LA EJECUCIÓN OPORTUNA DE LA VALIDACIÓN PRESUPUESTAL, EL CONTROL DE COMPRAS, CONTRATACIÓN, PAGOS, INVENTARIOS, ACTIVOS, MANTENIMIENTO, SERVICIOS COMPLEMENTARIOS, PÓLIZAS Y DEMÁS PROCESOS BAJO RESPONSABILIDAD DEL ÁREA.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Carlos Rafael Gonzalez Mariño",
     "cc_evaluador": "79954146",
     "rol": "Jefe",
     "aspectos": "Natalia se destaca por su compromiso, responsabilidad y conocimiento de sus funciones, demostrando un alto nivel de confianza en la gestión administrativa y financiera de Expofuturo. Se caracteriza por ser organizada, cuidadosa con los detalles, propositiva y orientada a la búsqueda de soluciones. Tiene autonomía para tomar decisiones, responde oportunamente a las necesidades de la operación y mantiene una buena disposición para apoyar a las diferentes áreas, contribuyendo al cumplimiento de los objetivos institucionales y al adecuado desarrollo de los eventos.",
     "recomendaciones": "Fortalecer los espacios de comunicación, retroalimentación y seguimiento con su equipo de trabajo, promoviendo reuniones periódicas que permitan revisar compromisos, anticipar necesidades y mantener una mayor articulación en las actividades del área. Asimismo, continuar fortaleciendo los mecanismos de control y seguimiento administrativo y financiero, así como la anticipación de situaciones que puedan impactar la operación, manteniendo los estándares de organización, responsabilidad y calidad que caracterizan su gestión.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Carlos Rafael Gonzalez Mariño",
   "COMPLETO": true
  },
  {
   "CC": "1087489165",
   "NOMBRE": "Daniela Rios Serna",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.84,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.0,
   "NOTA_FINAL": 98.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": "Demuestra compromiso y responsabilidad en el cumplimiento de las actividades asignadas.\nSe destaca por su disposición y actitud de servicio, brindando orientación clara y oportuna a los usuarios.",
     "recomendaciones": "Fortalecer la capacidad de mantener una adecuada separación entre las situaciones personales y las responsabilidades laborales, procurando que las circunstancias personales no interfieran en el cumplimiento de las funciones, los horarios y los compromisos establecidos, con el fin de garantizar un desempeño adecuado y contribuir al buen funcionamiento del equipo de trabaj",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1087553551",
   "NOMBRE": "Melissa Velasquez Colorado",
   "CARGO": "ASESOR ESPECIALIZADO CAE",
   "AREA": "Registros",
   "JEFE": "Yeison Andrés Rivas Ospina",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.5,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) 9.349",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Asesorías brindadas / Total de asesorías) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Número de matrículas enviadas / Total de matrículas enviadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites virtuales realizados / Total de trámites virtuales realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites RUES realizados / Total de trámites RUES realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Andrés Rivas Ospina",
     "cc_evaluador": "1088264776",
     "rol": "Jefe",
     "aspectos": "Disposición, responsabilidad, proactividad.",
     "recomendaciones": "Optimización de tiempos libres, apoyo en otras funciones del equipo.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Andrés Rivas Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1087554652",
   "NOMBRE": "Monica Yulieth Arbelaez Tabares",
   "CARGO": "ASESOR DE REGISTROS SEDES",
   "AREA": "Registros Públicos",
   "JEFE": "Milena Arcila Palacio",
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
   "NOTA_FINAL": 97.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Resultado obtenido / Meta asignada) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Inscripciones sin errores / Total de inscripciones realizadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": null,
     "recomendaciones": "Mejorar el seguimiento a los compromisos y/o pendientes, garantizando su gestión oportuna. \nFortalecer el cumplimiento de los horarios establecidos, contribuyendo a la organización del equipo de trabajo y al adecuado desarrollo de las actividades programadas.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1087989766",
   "NOMBRE": "Carmen Juliana Arboleda Gutierrez",
   "CARGO": "COORDINADOR SST",
   "AREA": "Gestión Humana",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.83,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.8,
   "NOTA_FINAL": 98.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Sst",
     "objetivo": "Cumplimiento Programa de SST",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Sst",
     "objetivo": "Indice accidentalidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Sst",
     "objetivo": "Cumplimiento del plan de trabajo en SST",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Aristizabal Ospina",
     "cc_evaluador": "75108181",
     "rol": "Jefe",
     "aspectos": "Es una persona que tiene disposición para el trabajo, es orientada al resultado. maneja sus emociones.",
     "recomendaciones": "debe contar con mayor disposición a la subordinación y al cumplimiento de las tareas que se le encomiendan mediante un instrucción definida, debe mejorar el reporte y comunicación con el dirección de gestión Humana.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1088000093",
   "NOMBRE": "Carolina Garcia Higuita",
   "CARGO": "ASESOR TRÁMITES NACIONALES Y SOPORTE RNT",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Trámites Nacionales Y Soporte Rnt",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Trámites Nacionales Y Soporte Rnt",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Trámites Nacionales Y Soporte Rnt",
     "objetivo": "(Peticiones respondidas dentro del término / Total de peticiones asignadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Trámites Nacionales Y Soporte Rnt",
     "objetivo": "(Trámites gestionados dentro del tiempo establecido / Total de trámites asignados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Trámites Nacionales Y Soporte Rnt",
     "objetivo": "(Cambios de domicilio gestionados dentro del tiempo establecido / Total de cambios de domicilio asignados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1088002894",
   "NOMBRE": "Natalia Gomez Bedoya",
   "CARGO": "COORDINADOR AFILIADO PREFERENCIAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.72,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.78,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.4,
   "NOTA_FINAL": 97.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Afiliado Preferencial",
     "objetivo": "Cumplir las metas del PAT relacionadas con atención y fortalecimiento empresarial.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Afiliado Preferencial",
     "objetivo": "Promover y realizar la vinculación de empresarios a los servicios ofrecidos del Centro de Desarrollo Empresarial.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Afiliado Preferencial",
     "objetivo": "Garantizar el seguimiento y la calidad del servicio del Centro de Desarrollo Empresarial.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1088008990",
   "NOMBRE": "Diana Marcela Londoño Correa",
   "CARGO": "PROFESIONAL ESPECIALIZADO DE CONTABILIDAD",
   "AREA": "Financiera",
   "JEFE": "Julian Andrés Tabarquino Mapura",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 97.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Realizar la causación de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Realizar el tratamiento tributario de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Realizar control contable sobre los hechos economicos de la entidad (Contratos, convenios, legalizaciones, anticipos, inversiones, cartera,etc)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Emitir informes solicitados por el jefe de contabilidad y/o director financiero",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Julian Andrés Tabarquino Mapura",
     "cc_evaluador": "1088244163",
     "rol": "Jefe",
     "aspectos": "es responsable, tiene el conocimiento para el desempeño de las funciones",
     "recomendaciones": "Mejoramiento continuo en los procesos a realizar frente a las otras áreas o a sus funciones",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Julian Andrés Tabarquino Mapura",
   "COMPLETO": true
  },
  {
   "CC": "1088010899",
   "NOMBRE": "Verónica Roldan Bedoya",
   "CARGO": "TECNICO OPERATIVO DE REGISTROS PÚBLICOS",
   "AREA": "Registros",
   "JEFE": "Valentina Osorio Cifuentes",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 99.1,
   "NOTA_FINAL": 99.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "(Certificados especiales sin error / Total de certificados especiales) x 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tecnico Operativo De Registros Públicos",
     "objetivo": "(libros de comercio con error / Total libros radicados)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Valentina Osorio Cifuentes",
   "COMPLETO": true
  },
  {
   "CC": "1088014404",
   "NOMBRE": "Maria Nathalie Salazar Gomez",
   "CARGO": "ASESOR ESPECIALIZADO CAE",
   "AREA": "Registros",
   "JEFE": "Yeison Andrés Rivas Ospina",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.96,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 99.1,
   "NOTA_FINAL": 99.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) 9.349",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Asesorías brindadas / Total de asesorías) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Número de matrículas enviadas / Total de matrículas enviadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites virtuales realizados / Total de trámites virtuales realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites RUES realizados / Total de trámites RUES realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Andrés Rivas Ospina",
     "cc_evaluador": "1088264776",
     "rol": "Jefe",
     "aspectos": "Proactividad, trabajo en equipo, responsabilidad, disposición, compromiso.",
     "recomendaciones": "Optimizar los tiempos, autocontrol y generar confianza.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Andrés Rivas Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1088018898",
   "NOMBRE": "Angie Maria Orozco López",
   "CARGO": "AUXILIAR DE RADICACIÓN Y ARCHIVO",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.79,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.7,
   "NOTA_FINAL": 97.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Gestionar la recepción, radicación, distribución y despacho de la correspondencia de la entidad, asegurando el cumplimiento de los procedimientos establecidos y los tiempos definidos para cada trámite",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Garantizar el registro oportuno y correcto de la información relacionada con radicaciones, guías de despacho, comprobantes de entrega, devoluciones y demás soportes en Docxflow y en los controles establecidos por la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Apoyar los procesos de gestion documental y la recepción de evidencias de las ordendes de compra verificando su pertinencia y veracidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Cumplir con el 100% de los procesos archivísticos programados y mantener actualizados el 100% de los instrumentos archivísticos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Ejecutar al menos el 95% de las actividades definidas en el plan de fortalecimiento de la gestión documental electrónica y la estrategia de Cero Papel implementando estrategias de gestión documental electrónica y de la política de Cero Papel, promoviendo la optimización de los procesos documentales mediante el uso eficiente del aplicativo Docxflow y demás herramientas tecnológicas de la Entidad.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Realizar seguimiento y acompañamiento a las diferentes áreas para garantizar la correcta aplicación de las Tablas de Retención Documental (TRD), promoviendo el cumplimiento de los lineamientos archivísticos institucionales y la mejora continua de los procesos, lograr que al menos el 95 % de las áreas cumplan con la aplicación de las TRD y las directrices de gestión documental.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Administrar el archivo físico y digital de la entidad mediante la correcta aplicación de las Tablas de Retención Documental (TRD), asegurando la organización, conservación, digitalización, transferencias documentales y disponibilidad de la información, preservando su integridad y confidencialidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Atender oportunamente al menos el 98% de las solicitudes documentales dentro de los tiempos definidos por la entidad, manteniendo un nivel de satisfacción de los usuarios internos igual o superior al 95%, cuando aplique",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Mantener actualizados los archivos físicos y digitales de la entidad, garantizando el registro oportuno de la información y la disponibilidad de los documentos para consulta, Mantener actualizado el 100% de los registros documentales asignados a ella",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Es una persona comprometida con su trabajo y con la institución siempre logrando la mejora continua.",
     "recomendaciones": "Debe trabajar para lograr una mayor integración con el equipo y debe continuar con sus estudios.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1088025523",
   "NOMBRE": "Laura Natalia Tovar Martinez",
   "CARGO": "ASESOR ESPECIALIZADO CAE",
   "AREA": "Registros",
   "JEFE": "Yeison Andrés Rivas Ospina",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.84,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.1,
   "NOTA_FINAL": 98.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) 9.349",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Asesorías brindadas / Total de asesorías) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Número de matrículas enviadas / Total de matrículas enviadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites virtuales realizados / Total de trámites virtuales realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites RUES realizados / Total de trámites RUES realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Andrés Rivas Ospina",
     "cc_evaluador": "1088264776",
     "rol": "Jefe",
     "aspectos": "Compromiso, responsabilidad, trabajo en equipo, disposición.",
     "recomendaciones": "Optimizar tiempos y autocontrol.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Andrés Rivas Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1088026597",
   "NOMBRE": "Karen Andrea Vesga Martinez",
   "CARGO": "AUXILIAR ADMINISTRATIVO Y FINANCIERO EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Natalia Marin Cano",
   "COMP_AUTO": 3.72,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.76,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 93.9,
   "NOTA_FINAL": 91.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo Y Financiero Expofuturo",
     "objetivo": "GARANTIZAR LA EJECUCIÓN OPORTUNA DE LOS PROCESOS ADMINISTRATIVOS Y FINANCIEROS MEDIANTE LA ELABORACIÓN DE FACTURACIÓN, VERIFICACIÓN DE PAGOS, GESTIÓN DE CARTERA, ADMINISTRACIÓN DE CAJA MENOR Y APOYO A LOS PROCESOS DE COMPRAS, CONTRIBUYENDO AL ADECUADO FUNCIONAMIENTO OPERATIVO DEL CENTRO DE CONVENCIONES.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo Y Financiero Expofuturo",
     "objetivo": "GARANTIZAR LA CONFIABILIDAD Y OPORTUNIDAD EN EL MANEJO DE LA INFORMACIÓN ADMINISTRATIVA Y FINANCIERA MEDIANTE EL ADECUADO REGISTRO, CONTROL Y SEGUIMIENTO DE LA DOCUMENTACIÓN, LOS INGRESOS, LOS SERVICIOS COMPLEMENTARIOS Y LOS REPORTES REQUERIDOS POR LA OPERACIÓN.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo Y Financiero Expofuturo",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES ADMINISTRATIVOS BAJO SU RESPONSABILIDAD, MEDIANTE LA ADECUADA GESTIÓN DOCUMENTAL Y CUSTODIA DE LA INFORMACIÓN Y CUMPLIMIENTO DE LOS PROCEDIMIENTOS INSTITUCIONALES.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Marin Cano",
     "cc_evaluador": "1086279810",
     "rol": "Jefe",
     "aspectos": "Se destaca de Karen su compromiso, responsabilidad y excelente disposición para apoyar tanto a sus compañeros como al equipo de trabajo. Es una persona colaboradora, solidaria y siempre atenta a brindar ayuda cuando se requiere. Se reconoce especialmente su iniciativa para ponerse al día con las actividades pendientes, su capacidad de apoyo y su actitud de servicio, que contribuyen significativamente al cumplimiento de los objetivos y al buen funcionamiento del equipo.",
     "recomendaciones": "Como oportunidad de mejora, se recomienda fortalecer la priorización y organización de las actividades, identificando aquellas tareas que requieren mayor atención o tienen tiempos de entrega más próximos. Esto permitirá optimizar el tiempo, enfocar los esfuerzos en lo más importante y garantizar el cumplimiento oportuno de las responsabilidades.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Marin Cano",
   "COMPLETO": true
  },
  {
   "CC": "1088031262",
   "NOMBRE": "Natalia Maria Ocampo Caicedo",
   "CARGO": "COORDINADOR ESTRATÉGICO DE COMUNICACIONES",
   "AREA": "Comunicaciones",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.78,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.5,
   "NOTA_FINAL": 97.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Estratégico De Comunicaciones",
     "objetivo": "Planear, elaborar y ejecutar las parrillas de contenido para las redes sociales de la Cámara de Comercio de Pereira y gestionar publicaciones y coordinar la comunicación digital de ferias, eventos y actividades institucionales. Realizar mínimo 100 contenidos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Estratégico De Comunicaciones",
     "objetivo": "Realizar mínimo 30 cubrimientos, crear y editar contenido audiovisual en tiempo real y apoyar la divulgación de iniciativas de las diferentes áreas, fortaleciendo la presencia digital de la entidad.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1088237665",
   "NOMBRE": "Jakeline Trujillo Marin",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": "Mantiene una actitud colaborativa y disposición para apoyar las necesidades del equipo.",
     "recomendaciones": "Continuar desarrollando habilidades en el manejo de las herramientas y canales virtuales de atención.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1088244163",
   "NOMBRE": "Julian Andrés Tabarquino Mapura",
   "CARGO": "JEFE DE CONTABILIDAD",
   "AREA": "Financiera",
   "JEFE": "Juan Diego Rendon Idarraga",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.83,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.8,
   "NOTA_FINAL": 98.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Jefe De Contabilidad",
     "objetivo": "Presentar las declaraciones tributarías correspondientes de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Contabilidad",
     "objetivo": "Realizar los reportes normativos de las diferentes entidades que requieren control",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Contabilidad",
     "objetivo": "Presentacion de los estados financieros intermedios de la entidad a nivel de corte requerido por entidades financieras",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Contabilidad",
     "objetivo": "Certificar los diferentes documentos oficiales que requieran desde la jefatura de contabilidad",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Juan Diego Rendon Idarraga",
     "cc_evaluador": "10006062",
     "rol": "Jefe",
     "aspectos": "funcionario muy colaborativo, responsable y con amplio conocimiento técnico",
     "recomendaciones": "trabajar más de la mano de tesorería",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Juan Diego Rendon Idarraga",
   "COMPLETO": true
  },
  {
   "CC": "1088244580",
   "NOMBRE": "Lina Maria Trejos Vinasco",
   "CARGO": "ASESOR DE REGISTROS SEDES",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.91,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.8,
   "NOTA_FINAL": 99.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Resultado obtenido / Meta asignada) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Inscripciones sin errores / Total de inscripciones realizadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1088248046",
   "NOMBRE": "Milena Arcila Palacio",
   "CARGO": "COORDINADOR ASESORES DE REGISTROS",
   "AREA": "Registros Públicos",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.36,
   "PUNTAJE_DESEMPENO": 80.0,
   "PUNTAJE_POTENCIAL": 84.1,
   "NOTA_FINAL": 81.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Asesores De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Asesores De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Asesores De Registros",
     "objetivo": "(Peticiones respondidas dentro del término / Total de peticiones asignadas) × 100",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Asesores De Registros",
     "objetivo": "Resultado del informe entregado por la dirección de Control Interno",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.3
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1088257404",
   "NOMBRE": "Yenny Yurley Zamudio Ospina",
   "CARGO": "PROFESIONAL ESPECIALIZADO DE CONTABILIDAD",
   "AREA": "Financiera",
   "JEFE": "Julian Andrés Tabarquino Mapura",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.89,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 97.3,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Realizar la causación de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Realizar el tratamiento tributario de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Realizar control contable sobre los hechos economicos de la entidad (Contratos, convenios, legalizaciones, anticipos, inversiones, cartera,etc)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado De Contabilidad",
     "objetivo": "Emitir informes solicitados por el jefe de contabilidad y/o director financiero",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Julian Andrés Tabarquino Mapura",
     "cc_evaluador": "1088244163",
     "rol": "Jefe",
     "aspectos": "Es cuidadosa con la información , se realizan informes para todos los terceros que soliciten, buen conocimiento tributario y  contable",
     "recomendaciones": "mejoras continuas con otras áreas para mejorar los procesos",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Julian Andrés Tabarquino Mapura",
   "COMPLETO": true
  },
  {
   "CC": "1088260018",
   "NOMBRE": "Sandra Milena Zuluaga Ocampo",
   "CARGO": "DIRECTOR CONTROL INTER SERVICIO CLIENTE Y CALIDAD",
   "AREA": "Control Interno, Servicio al Cliente y Calidad",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.84,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 97.0,
   "NOTA_FINAL": 92.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director Control Inter Servicio Cliente Y Calidad",
     "objetivo": "% de seguimiento semestral realizado y presentado a Presidencia y entes de control dentro de los plazos establecidos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Control Inter Servicio Cliente Y Calidad",
     "objetivo": "% de informes obligatorios presentados dentro del plazo legal y sin requerimientos por información faltante.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Director Control Inter Servicio Cliente Y Calidad",
     "objetivo": "% de acciones de mejora institucionales cerradas oportunamente derivadas de auditorías, entes de control, PQRS y revisiones del SGC.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Director Control Inter Servicio Cliente Y Calidad",
     "objetivo": "(Número de auditorías ejecutadas / Número de auditorías programadas) x 100",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Sensibilidad a lineamientos",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1088263837",
   "NOMBRE": "Andrea Salazar Nieto",
   "CARGO": "GERENTE AGENCIA DE PROMOCIÓN PEREIRA Y RISARALDA",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.69,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.79,
   "PUNTAJE_DESEMPENO": 93.3,
   "PUNTAJE_POTENCIAL": 94.7,
   "NOTA_FINAL": 93.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Gerente Agencia De Promoción Pereira Y Risaralda",
     "objetivo": "1. Captar y apoyar la realización de eventos en Risaralda",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Agencia De Promoción Pereira Y Risaralda",
     "objetivo": "2. Promocionar a Risaralda como destino turístico a nivel nacional e internacional",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Agencia De Promoción Pereira Y Risaralda",
     "objetivo": "3. Fortalecer las capacidades del sector turismo de Risaralda a través del clúster IREC",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Agencia De Promoción Pereira Y Risaralda",
     "objetivo": "4. Promocionar a Risaralda como destino de inversión a nivel nacional e internacional.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Agencia De Promoción Pereira Y Risaralda",
     "objetivo": "5. Contribuir al desarrollo económico de Risaralda a través de la instalación de empresas.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Agencia De Promoción Pereira Y Risaralda",
     "objetivo": "6. Fortalecer el relacionamiento con entidades bilaterales e internacionales en temas de comercio exterior.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1088264776",
   "NOMBRE": "Yeison Andrés Rivas Ospina",
   "CARGO": "JEFE CENTRO DE ATENCIÓN EMPRESARIAL (CAE)",
   "AREA": "Registros",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.4,
   "PUNTAJE_DESEMPENO": 80.0,
   "PUNTAJE_POTENCIAL": 85.0,
   "NOTA_FINAL": 82.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Jefe Centro De Atención Empresarial (Cae)",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) 9.349",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe Centro De Atención Empresarial (Cae)",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe Centro De Atención Empresarial (Cae)",
     "objetivo": "(Peticiones respondidas dentro del término / Total de peticiones asignadas) × 100",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe Centro De Atención Empresarial (Cae)",
     "objetivo": "Cumplimiento de los indicadores - objetivos Adenda PAT / Metas indicadores objetivos Adenda PAT",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1088277910",
   "NOMBRE": "Juan David Leon Morales",
   "CARGO": "PROFESIONAL ESPECIALIZADO FINANCIERO",
   "AREA": "Financiera",
   "JEFE": "Juan Diego Rendon Idarraga",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.87,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.1,
   "NOTA_FINAL": 99.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional Especializado Financiero",
     "objetivo": "Realizar los reportes normativos de la Supersociedades",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado Financiero",
     "objetivo": "Realizar los reportes normativos de la Contraloría",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado Financiero",
     "objetivo": "Realizar los informes financieros mensuales de soporte a la dirección financiera para junta directiva",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional Especializado Financiero",
     "objetivo": "Realizar las modificaciones presupuestales aprobadas en el JSP7",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Análisis de problemas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Juan Diego Rendon Idarraga",
     "cc_evaluador": "10006062",
     "rol": "Jefe",
     "aspectos": "funcionario con alta capacidad analítica y orientado a resultados",
     "recomendaciones": "continuar en la búsqueda de integraciones tecnológicas que permitan mayor análisis y controles",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Juan Diego Rendon Idarraga",
   "COMPLETO": true
  },
  {
   "CC": "1088283987",
   "NOMBRE": "Nicolas Correa Murcia",
   "CARGO": "DIRECTOR DE DISEÑO DE EXPERIENCIAS",
   "AREA": "Diseño de Experiencias",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.84,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.9,
   "NOTA_FINAL": 98.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director De Diseño De Experiencias",
     "objetivo": "Dirigir y garantizar el desarrollo oportuno de las piezas gráficas requeridas por las diferentes áreas de la Cámara de Comercio mediante la producción de material gráfico de alta calidad, contribuyendo al cumplimiento de los objetivos institucionales y al fortalecimiento de la comunicación organizacional.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Diseño De Experiencias",
     "objetivo": "Dirigir desde cero conceptos creativos para eventos, campañas, ferias y proyectos estratégicos de la organización, construyendo sistemas visuales innovadores, coherentes con la identidad institucional y alineados con los objetivos de comunicación, que fortalezcan el posicionamiento de la Cámara de Comercio y sus iniciativas.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Diseño De Experiencias",
     "objetivo": "Dirigir estratégicamente el desarrollo de programas, proyectos y campañas institucionales mediante la creación de piezas y recursos de comunicación, proponiendo soluciones creativas e innovadoras que potencien la experiencia de los públicos, fortalezcan el posicionamiento institucional y generen valor para la organización.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Innovación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1088285069",
   "NOMBRE": "Juan Felipe Vergara Osorio",
   "CARGO": "TÉCNICO DE SISTEMAS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.78,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.77,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.2,
   "NOTA_FINAL": 97.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Técnico De Sistemas",
     "objetivo": "Estabilidad de la red, infraestructura cloud y seguridad perimetral",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico De Sistemas",
     "objetivo": "Oportunidad en soporte registral, entrega de certificados y reporte a entes externos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico De Sistemas",
     "objetivo": "Control riguroso de activos tecnológicos, licencias y documentación técnica",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "De resaltar la actitud ante los cambios de sus actividades cotidianas.",
     "recomendaciones": null,
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1088286209",
   "NOMBRE": "Eliana Milena Osuna Madrigal",
   "CARGO": "ASESOR CONTACT CENTER",
   "AREA": "Control Interno, Servicio al Cliente y Calidad",
   "JEFE": "Sandra Milena Zuluaga Ocampo",
   "COMP_AUTO": 3.62,
   "COMP_JEFE": 3.69,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.66,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 91.6,
   "NOTA_FINAL": 90.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Contact Center",
     "objetivo": "% de solicitudes atendidas dentro de los tiempos establecidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Contact Center",
     "objetivo": "% de calificación de satisfacción obtenida en las encuestas del servicio.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Contact Center",
     "objetivo": "% de actualización mensual del banco de respuestas frecuentes y participación en capacitaciones programadas.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sandra Milena Zuluaga Ocampo",
     "cc_evaluador": "1088260018",
     "rol": "Jefe",
     "aspectos": "La buena actitud frente a la labor realizada, el cumplimiento de sus funciones y cumplimiento de metas y labores extras establecidas.",
     "recomendaciones": "Fortalecer el orden y la organización de su puesto de trabajo, procurando mantener los documentos, materiales y elementos de uso frecuente en lugares definidos y de fácil acceso. Esto contribuirá a un ambiente de trabajo más organizado y al desarrollo eficiente de sus actividades.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sandra Milena Zuluaga Ocampo",
   "COMPLETO": true
  },
  {
   "CC": "1088290758",
   "NOMBRE": "Erika Melissa Segovia Mesa",
   "CARGO": "ANALISTA DE COMPRAS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.41,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.71,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 92.7,
   "NOTA_FINAL": 97.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista De Compras",
     "objetivo": "% de informes semestrales de indicadores entregados completos y dentro del plazo establecido.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Compras",
     "objetivo": "% de procesos de compra gestionados dentro de los tiempos establecidos en el procedimiento interno.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Compras",
     "objetivo": "% de informes SIRECI entregados dentro del plazo establecido y sin inconsistencias.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1088291452",
   "NOMBRE": "Juan Manuel Gonzalez Narvaez",
   "CARGO": "LÍDER DE INVESTIGACIONES SOCIOECONÓMICAS",
   "AREA": "Planeación",
   "JEFE": "Hellman David Camargo López",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.84,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.78,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 94.5,
   "NOTA_FINAL": 95.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Líder De Investigaciones Socioeconómicas",
     "objetivo": "Producir análisis, boletines o informes socioeconómicos y empresariales que soporten la toma de decisiones institucional y regional.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Líder De Investigaciones Socioeconómicas",
     "objetivo": "Actualizar bases de datos, tableros y visualizaciones socioeconómicas con información validada, trazable y pertinente para el análisis territorial.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Líder De Investigaciones Socioeconómicas",
     "objetivo": "Atender requerimientos de información económica, empresarial y territorial de Presidencia, proyectos y aliados con oportunidad y calidad técnica.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Hellman David Camargo López",
     "cc_evaluador": "1094939568",
     "rol": "Jefe",
     "aspectos": "Es muy responsable, es respuetoso y tiene conocimiento y buen manejo de los datos.",
     "recomendaciones": "En ocasiones se ofusca con las solicitudes, debe entender la dinámica de la institución y la inmediatez con la que operan algunos de los stake holders.",
     "fecha": "2026-11-18",
     "acciones": []
    }
   ],
   "REPORTA_A": "Hellman David Camargo López",
   "COMPLETO": true
  },
  {
   "CC": "1088292647",
   "NOMBRE": "Pamela Ríos López",
   "CARGO": "SECRETARIO GENERAL",
   "AREA": "Secretaría General",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.84,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.6,
   "NOTA_FINAL": 99.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Secretario General",
     "objetivo": "Sesiones programadas de junta directiva",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Secretario General",
     "objetivo": "Fortalecer el acompañamiento jurídico transversal a las áreas de la entidad, asegurando la emisión oportuna de conceptos, revisión de actos jurídicos y asesoría para la toma de decisiones.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Secretario General",
     "objetivo": "Porcentaje de informes y requerimientos presentados oportunamente a las entidades de control.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1088294452",
   "NOMBRE": "Natalia Navarro Restrepo",
   "CARGO": "COORDINADOR DE INVEST IN PEREIRA",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Andrea Salazar Nieto",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.89,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.3,
   "NOTA_FINAL": 98.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Número de empresas inversionistas asesoradas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Número de proyectos activos acompañados (incluyendo inversionistas instalados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Medición de empleo generado + inversión nacional e internacional generada",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Participación en mesas de planeación, de articulación local, nacional e internacional",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Cumplimiento con el PAT",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Asistencia y participación activa en ferias y eventos cámara",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Invest In Pereira",
     "objetivo": "Cumplimiento con lineamientos y procesos de la cámara",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Andrea Salazar Nieto",
     "cc_evaluador": "1088263837",
     "rol": "Jefe",
     "aspectos": "Natalia se preocupa por el cumplimiento de los objetivos de la Agencia, no sólo por los propios sino por los colectivos, está dispuesta a apoyar las áreas",
     "recomendaciones": null,
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Andrea Salazar Nieto",
   "COMPLETO": true
  },
  {
   "CC": "1088296258",
   "NOMBRE": "Sara Díaz Gómez",
   "CARGO": "DIRECTOR JURIDICO DE REGISTROS",
   "AREA": "Jurídica de Registros",
   "JEFE": "Pamela Ríos López",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.81,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 95.2,
   "NOTA_FINAL": 96.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director Juridico De Registros",
     "objetivo": "Garantizar el cumplimiento de los términos legales en los trámites de los Registros Públicos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Juridico De Registros",
     "objetivo": "Asegurar que la atención al usuario sea brindada de manera oportuna, eficiente y con calidad, conforme a los estándares de servicio establecidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Director Juridico De Registros",
     "objetivo": "Cumplir con el plan anual de trabajo",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Pamela Ríos López",
   "COMPLETO": true
  },
  {
   "CC": "1088297396",
   "NOMBRE": "Erika Viviana Nieto Cortes",
   "CARGO": "PROF 1 CONTROL INTERNO Y SERVICIO AL CLIENTE",
   "AREA": "Control Interno, Servicio al Cliente y Calidad",
   "JEFE": "Sandra Milena Zuluaga Ocampo",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.66,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.78,
   "PUNTAJE_DESEMPENO": 83.3,
   "PUNTAJE_POTENCIAL": 94.5,
   "NOTA_FINAL": 87.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Prof 1 Control Interno Y Servicio Al Cliente",
     "objetivo": "% de PQRSF monitoreadas dentro de los tiempos establecidos.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Prof 1 Control Interno Y Servicio Al Cliente",
     "objetivo": "% de informes de PQRSF y satisfacción entregados oportunamente.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Prof 1 Control Interno Y Servicio Al Cliente",
     "objetivo": "% de actividades de auditoría realizadas frente a las programadas.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Sensibilidad a lineamientos",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sandra Milena Zuluaga Ocampo",
     "cc_evaluador": "1088260018",
     "rol": "Jefe",
     "aspectos": "Es una persona con buena disposición para sus funciones desempeñadas.",
     "recomendaciones": "Fortalecer la comunicación respetuosa y la disposición frente a la retroalimentación de su jefe inmediato. En varias ocasiones, ante observaciones sobre su trabajo, ha respondido de manera confrontativa, lo que dificulta el diálogo y la implementación de los ajustes solicitados. Se espera que exprese sus inquietudes o desacuerdos en un tono profesional y que dé seguimiento a las orientaciones y compromisos relacionados con sus funciones.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sandra Milena Zuluaga Ocampo",
   "COMPLETO": true
  },
  {
   "CC": "1088298121",
   "NOMBRE": "Federico Mejia Echeverry",
   "CARGO": "COORDINADOR PROMOCIÓN DE DESTINO",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Andrea Salazar Nieto",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.66,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 97.5,
   "PUNTAJE_POTENCIAL": 93.0,
   "NOTA_FINAL": 95.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Número de eventos nacionales e internacionales confirmados con apoyo del Bureau",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Reporte de la medición de derrama económica y asistencia a eventos realizados en el destino y gestionados por el Bureau",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Número de postulaciones enviadas para captar eventos",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Realizar encuestas de satisfacción a los miembros del bureau",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Nuevos convenios y/o afiliaciones logradas con empresas o instituciones",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Cumplimiento con el PAT",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Asistencia y participación activa en ferias y eventos cámara",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Promoción De Destino",
     "objetivo": "Cumplimiento con lineamientos y procesos de la cámara",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.35
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Andrea Salazar Nieto",
     "cc_evaluador": "1088263837",
     "rol": "Jefe",
     "aspectos": "Federico es una persona con iniciativa y entusiasmo en el desarrollo de las actividades de la coordinación, aunque lleva poco tiempo ha logrado captar la dinámica y el Adn de la Cámara",
     "recomendaciones": "Debe seguir trabajando en ser minucioso con las actividades y procedimientos de la Cámara, en el seguimiento y en el acompañamiento a los eventos y los miembros del bureau",
     "fecha": "2026-11-23",
     "acciones": []
    }
   ],
   "REPORTA_A": "Andrea Salazar Nieto",
   "COMPLETO": true
  },
  {
   "CC": "1088302360",
   "NOMBRE": "Valentina Ramirez Marulanda",
   "CARGO": "DIRECTOR CENTRO DE ARBITRAJE Y CONCILIACIÓN (CAC)",
   "AREA": "Centro de Arbitraje y Conciliación",
   "JEFE": "Pamela Ríos López",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.62,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 91.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director Centro De Arbitraje Y Conciliación (Cac)",
     "objetivo": "Promocionar y prestar los servicios propios del CAC (Conciliaciones, arbitrajes, insolvencias, amigable composición y Recuperación empresarial)",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Director Centro De Arbitraje Y Conciliación (Cac)",
     "objetivo": "Realizar diplomados virtuales en conciliación e insolvencia de Persona Natural no Comerciante",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Director Centro De Arbitraje Y Conciliación (Cac)",
     "objetivo": "Organizar y realizar capacitaciones en temas de actualidad jurídica y del CAC a los abogados y/o comunidad en general de la región",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Pamela Ríos López",
     "cc_evaluador": "1088292647",
     "rol": "Jefe",
     "aspectos": "Es una profesional con conocimiento y desarrolla las actividades que se le asignan.",
     "recomendaciones": "Continuar desarrollando de manera profesional las actividades que se le asignan.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Pamela Ríos López",
   "COMPLETO": true
  },
  {
   "CC": "1088303772",
   "NOMBRE": "Yessica Gaviria Tovar",
   "CARGO": "LIDER DE FERIAS COMERCIALES",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Lider De Ferias Comerciales",
     "objetivo": "Ejecutar las ferias, eventos y proyectos asignados conforme al PAT y la Adenda.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Lider De Ferias Comerciales",
     "objetivo": "Garantizar el cumplimiento administrativo, técnico y presupuestal de los convenios y proyectos a cargo.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Lider De Ferias Comerciales",
     "objetivo": "Gestionar la participación de empresarios y aliados en las ferias comerciales, contribuyendo al cumplimiento de las metas del PAT.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1088307737",
   "NOMBRE": "Laura Maria Cuervo Echeverry",
   "CARGO": "DIRECTOR DE SERVICIOS EMPRESARIALES",
   "AREA": "Servicios Empresariales",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 99.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director De Servicios Empresariales",
     "objetivo": "Comercializar las ferias, congresos, foros, áreas culturales, diplomados, base de datos de la Cámara de Comercio.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Servicios Empresariales",
     "objetivo": "Controlar mensualmente el cumplimiento de las metas de las áreas del cargo",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Servicios Empresariales",
     "objetivo": "Planear y elaborar la programación de los diferentes eventos y ferias, incluyendo cronograma, presupuesto y capacitadores",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1088309709",
   "NOMBRE": "Juan Guillermo Amariles Gil",
   "CARGO": "AUXILIAR DE ACTIVOS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.26,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.7,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 92.6,
   "NOTA_FINAL": 95.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Activos",
     "objetivo": "Cumplir con el cronograma de inventarios anual de la sede principal, sus sedes y expofuturo (# pro / # ejecutado)",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Activos",
     "objetivo": "Garantizar la entrega de activos a los colaboradores de la camara de comercio, sus sedes y expofuturo (# ingresados / # Entregados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Activos",
     "objetivo": "Garantizar la creacion de los activos en JSP7 (# Compras/# Creados)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Es una persona proactiva y su calidad humana genera acercamiento con el equipo de trabajo",
     "recomendaciones": null,
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1088312673",
   "NOMBRE": "Paula Daniela Bernal Morris",
   "CARGO": "EJECUTIVO COMERCIAL EXPOFUTURO",
   "AREA": "Expofuturo",
   "JEFE": "Maria Alejandra Castaño Murillo",
   "COMP_AUTO": 3.03,
   "COMP_JEFE": 3.44,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.28,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 81.9,
   "NOTA_FINAL": 90.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Ejecutivo Comercial Expofuturo",
     "objetivo": "GESTIONAR EL CUMPLIMIENTO DEL PRESUPUESTO DE INGRESOS POR COMERCIALIZACIÓN DE EVENTOS ASIGNADO A SU PORTAFOLIO, MEDIANTE LA IDENTIFICACIÓN DE OPORTUNIDADES DE NEGOCIO, LA GESTIÓN COMERCIAL Y EL CIERRE EFECTIVO DE VENTAS.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Ejecutivo Comercial Expofuturo",
     "objetivo": "CUMPLIR LA META DE EVENTOS ASIGNADOS MEDIANTE LA PROSPECCIÓN DE CLIENTES, EL SEGUIMIENTO A OPORTUNIDADES COMERCIALES Y EL CIERRE EFECTIVO DE NEGOCIOS, CONTRIBUYENDO AL CUMPLIMIENTO DE LAS METAS COMERCIALES DEL CENTRO DE CONVENCIONES.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Ejecutivo Comercial Expofuturo",
     "objetivo": "GARANTIZAR LA CALIDAD Y OPORTUNIDAD DE LA GESTIÓN COMERCIAL MEDIANTE LA ADECUADA ADMINISTRACIÓN DEL PROCESO COMERCIAL, INCLUYENDO LA ELABORACIÓN DE PROPUESTAS, ÓRDENES DE SERVICIO, GESTIÓN DOCUMENTAL, SEGUIMIENTO A CLIENTES, RECAUDO Y CIERRE ADMINISTRATIVO DE LOS EVENTOS COMERCIALIZADOS.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.3
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.2
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.1
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 2.85
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 2.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Maria Alejandra Castaño Murillo",
     "cc_evaluador": "1088316342",
     "rol": "Jefe",
     "aspectos": "Su capacidad de gestión, interacción con los clientes y respuesta, generan una fidelización importante para que se vuelvan a generar eventos en mediano y corto plazo, generando una satisfacción con el servicio brindado en todos los aspectos del evento.",
     "recomendaciones": "Ser un poco mas laxa en situaciones de estres o dificultad en los eventos, maniobrando con las herramientas y posibilidades en los eventos y los proveedores, para que los eventos y la satisfacción del cliente sea acorde a las soluciones brindadas frente a las situaciones presentadas",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Maria Alejandra Castaño Murillo",
   "COMPLETO": true
  },
  {
   "CC": "1088316342",
   "NOMBRE": "Maria Alejandra Castaño Murillo",
   "CARGO": "COORDINADOR COMERCIAL EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Carlos Rafael Gonzalez Mariño",
   "COMP_AUTO": 3.78,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.86,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.4,
   "NOTA_FINAL": 98.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Comercial Expofuturo",
     "objetivo": "CUMPLIR EL PRESUPUESTO DE INGRESOS POR COMERCIALIZACIÓN DE EVENTOS.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Comercial Expofuturo",
     "objetivo": "CUMPLIR LA META ANUAL DE EVENTOS COMERCIALIZADOS.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Comercial Expofuturo",
     "objetivo": "GARANTIZAR LA RENTABILIDAD DE LOS EVENTOS COMERCIALIZADOS.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Carlos Rafael Gonzalez Mariño",
     "cc_evaluador": "79954146",
     "rol": "Jefe",
     "aspectos": "María Alejandra se destaca por su compromiso, dedicación y conocimiento del negocio, demostrando una orientación permanente al cumplimiento de los objetivos comerciales. Durante su gestión ha logrado cumplir los presupuestos de ingresos, las metas de eventos comercializados y los objetivos de rentabilidad. Se resalta su capacidad para establecer relaciones de confianza con los clientes, su habilidad comercial y su disposición para generar nuevas oportunidades de negocio. Asimismo, demuestra un liderazgo cercano con su equipo, brindando acompañamiento, respaldo y seguimiento a sus colaboradoras. Es una persona organizada, responsable y comprometida con los resultados de Expofuturo.",
     "recomendaciones": "Fortalecer la articulación entre la gestión comercial y las áreas operativas, procurando validar previamente la viabilidad de los compromisos y condiciones ofrecidas a los clientes, para garantizar su adecuado cumplimiento. Continuar mejorando la priorización de actividades y el seguimiento oportuno a las oportunidades comerciales, buscando equilibrar las responsabilidades operativas con la generación de nuevos negocios. Asimismo, fortalecer la autonomía en la toma de decisiones y la estructuración de estrategias de negociación, aprovechando su conocimiento y experiencia comercial para continuar impulsando el crecimiento de Expofuturo.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Carlos Rafael Gonzalez Mariño",
   "COMPLETO": true
  },
  {
   "CC": "1088320715",
   "NOMBRE": "Claudia Patricia Correa Palacio",
   "CARGO": "AUXILIAR ADMINISTRATIVO DE COMUNICACIONES",
   "AREA": "Comunicaciones",
   "JEFE": "Natalia Maria Ocampo Caicedo",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.77,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.2,
   "NOTA_FINAL": 97.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo De Comunicaciones",
     "objetivo": "Organizar y mantener actualizado el archivo físico y digital de la Dirección de Comunicaciones.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo De Comunicaciones",
     "objetivo": "Gestionar los procesos de compras, cotizaciones y pagos a proveedores del área, haciendo el respectivo seguimiento a la facturación.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Administrativo De Comunicaciones",
     "objetivo": "Consolidar y mantener actualizadas las bases de datos de contactos, periodistas, medios de comunicación y aliados estratégicos.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Maria Ocampo Caicedo",
   "COMPLETO": true
  },
  {
   "CC": "1088322785",
   "NOMBRE": "Valentina Osorio Cifuentes",
   "CARGO": "LÍDER DIGITACIÓN Y DIGITALIZACIÓN",
   "AREA": "Registros",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.38,
   "PUNTAJE_DESEMPENO": 80.0,
   "PUNTAJE_POTENCIAL": 84.4,
   "NOTA_FINAL": 81.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Líder Digitación Y Digitalización",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Líder Digitación Y Digitalización",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Líder Digitación Y Digitalización",
     "objetivo": "(Peticiones respondidas dentro del término / Total de peticiones asignadas) × 100",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Líder Digitación Y Digitalización",
     "objetivo": "Promedio de los resultados de calidad de los procesos asignados al personal DyD",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "1088327721",
   "NOMBRE": "Anyi Paola Garcia Zapata",
   "CARGO": "PROFESIONAL DE DESARROLLO REGIONAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.0,
   "NOTA_FINAL": 98.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional De Desarrollo Regional",
     "objetivo": "Ejecutar y realizar seguimiento a los programas, proyectos y convenios asignados, contribuyendo al cumplimiento de las metas del PAT y la Adenda.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Desarrollo Regional",
     "objetivo": "Garantizar la entrega oportuna de los informes técnicos, financieros y de gestión, así como el control de cronogramas y entregables de los programas a cargo.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Desarrollo Regional",
     "objetivo": "Gestionar la convocatoria, vinculación y acompañamiento de empresarios, manteniendo actualizada la información y el CRM institucional.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1088329364",
   "NOMBRE": "Juan Sebastian Oquendo Medina",
   "CARGO": "PROFESIONAL 1 CONTROL INTERNO Y CALIDAD",
   "AREA": "Control Interno, Servicio al Cliente y Calidad",
   "JEFE": "Sandra Milena Zuluaga Ocampo",
   "COMP_AUTO": 3.56,
   "COMP_JEFE": 3.69,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.64,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 90.9,
   "NOTA_FINAL": 94.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Control Interno Y Calidad",
     "objetivo": "% de auditorías ejecutadas frente a las programadas.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Control Interno Y Calidad",
     "objetivo": "% de solicitudes documentales gestionadas dentro del tiempo establecido.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Control Interno Y Calidad",
     "objetivo": "% de acciones en seguimiento dentro de la fecha establecida.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Sensibilidad a lineamientos",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.35
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sandra Milena Zuluaga Ocampo",
     "cc_evaluador": "1088260018",
     "rol": "Jefe",
     "aspectos": "Es un colaborador que se esfuerza por hacer bien su trabajo, acata las directrices dadas y se esmera por cumplir con las funciones encomendadas.",
     "recomendaciones": "se recomienda fortalecer la disposición y apertura frente a actividades que no correspondan directamente a sus preferencias o funciones habituales, procurando asumirlas con la misma actitud de colaboración y compromiso. Asimismo, es importante mejorar la participación en la difusión y socialización de la información institucional cuando sea requerida, atendiendo oportunamente estas solicitudes y aportando al trabajo articulado del equipo.",
     "fecha": "2026-11-19",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sandra Milena Zuluaga Ocampo",
   "COMPLETO": true
  },
  {
   "CC": "1088329434",
   "NOMBRE": "Natalia Correa Lopez",
   "CARGO": "ASISTENTE DE PRESIDENCIA",
   "AREA": "Presidencia",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.58,
   "COMP_JEFE": 3.69,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.64,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 91.1,
   "NOTA_FINAL": 94.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asistente De Presidencia",
     "objetivo": "Cumplimiento en la presentación de informes a Junta Directiva.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Asistente De Presidencia",
     "objetivo": "% de órdenes con evidencias cargadas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asistente De Presidencia",
     "objetivo": "Porcentaje de sesiones coordinadas conforme a los requisitos establecidos.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1088330400",
   "NOMBRE": "Maria Adelaida Giraldo Saavedra",
   "CARGO": "AUXILIAR DE RECEPCIÓN DE PRESIDENCIA",
   "AREA": "Presidencia",
   "JEFE": "Natalia Correa Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.59,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.76,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 93.9,
   "NOTA_FINAL": 91.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Recepción De Presidencia",
     "objetivo": "% de reportes entregados según el cronograma establecido por el área de Gestión Humana",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Recepción De Presidencia",
     "objetivo": "% de reuniones apoyadas",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Recepción De Presidencia",
     "objetivo": "% de legalizaciones entregadas dentro del término (5 primeros días habiles del mes)",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Correa Lopez",
   "COMPLETO": true
  },
  {
   "CC": "1088333616",
   "NOMBRE": "Andres Felipe Guevara Bueno",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 98.0,
   "PUNTAJE_POTENCIAL": 95.5,
   "NOTA_FINAL": 97.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1088334817",
   "NOMBRE": "Sandra Janeth Yarce Maldonado",
   "CARGO": "PROFESIONAL 1 AFILIADO PREFERENCIAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Natalia Gomez Bedoya",
   "COMP_AUTO": 3.62,
   "COMP_JEFE": 3.56,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.59,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 89.7,
   "NOTA_FINAL": 95.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Afiliado Preferencial",
     "objetivo": "Ejecutar las actividades asignadas para el cumplimiento de las metas del PAT del Centro de Desarrollo Empresarial.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Afiliado Preferencial",
     "objetivo": "Brindar acompañamiento y atención a empresarios, garantizando el cumplimiento de la meta asignada.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Afiliado Preferencial",
     "objetivo": "Mantener actualizada la información técnica y administrativa de los programas mediante la entrega oportuna de informes y bases de datos.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Sensibilidad a lineamientos",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Gomez Bedoya",
     "cc_evaluador": "1088002894",
     "rol": "Jefe",
     "aspectos": "se destaca su compromiso, responsabilidad, disposición y actitud de servicio. Su colaboración y apoyo contribuyen al cumplimiento de las actividades y al fortalecimiento del trabajo en equipo",
     "recomendaciones": "Continuar fortaleciendo su autonomía, iniciativa y organización, procurando anticiparse a los requerimientos y mantener una gestión eficiente de sus responsabilidades",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Gomez Bedoya",
   "COMPLETO": true
  },
  {
   "CC": "1088336012",
   "NOMBRE": "Ana Sofia Caro Casas",
   "CARGO": "AUXILIAR 1 DE SISTEMAS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.5,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.74,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 93.6,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar 1 De Sistemas",
     "objetivo": "Eficiencia en el mantenimiento preventivo y reducción de fallas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar 1 De Sistemas",
     "objetivo": "Gestión y efectividad del soporte técnico a usuarios",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar 1 De Sistemas",
     "objetivo": "Disponibilidad de sistemas de atención y satisfacción del cliente interno",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar 1 De Sistemas",
     "objetivo": "Cobertura del plan de mantenimiento preventivo y disponibilidad de hardware",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar 1 De Sistemas",
     "objetivo": "Oportunidad en el soporte técnico descentralizado y registro de la gestión",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar 1 De Sistemas",
     "objetivo": "Control y consistencia de inventarios tecnológicos bajo su responsabilidad",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Su compromiso con el trabajo.",
     "recomendaciones": "Seguir estudiando.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1088336896",
   "NOMBRE": "Laura Castaño Galeano",
   "CARGO": "COOR GESTIÓN CONTRACTUAL Y ASUNTOS LEGAL",
   "AREA": "Secretaría General",
   "JEFE": "Pamela Ríos López",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 99.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coor Gestión Contractual Y Asuntos Legal",
     "objetivo": "Garantizar la gestión oportuna de los procesos contractuales y documentos jurídicos asignados.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coor Gestión Contractual Y Asuntos Legal",
     "objetivo": "Cumplimiento en la entrega de informes a entidades de control.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coor Gestión Contractual Y Asuntos Legal",
     "objetivo": "% de actividades relacionadas con el cumplimiento",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Sensibilidad a lineamientos",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Pamela Ríos López",
     "cc_evaluador": "1088292647",
     "rol": "Jefe",
     "aspectos": "Es una profesional competente, con sólidos conocimientos y un muy buen desempeño en el desarrollo de sus funciones. Se destaca por su capacidad, compromiso y calidad en la ejecución de sus labores.",
     "recomendaciones": "Continuar desempeñando sus labores con el mismo compromiso, responsabilidad y profesionalismo",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Pamela Ríos López",
   "COMPLETO": true
  },
  {
   "CC": "1088337433",
   "NOMBRE": "Valentina Moncada Rubio",
   "CARGO": "ASESOR COMERCIAL SERVICIOS EMPRESARIALES",
   "AREA": "Servicios Empresariales",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.74,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.83,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.8,
   "NOTA_FINAL": 98.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Comercial Servicios Empresariales",
     "objetivo": "Alcanzar un cumplimiento mínimo del 95% del presupuesto anual asignado de $595.500.000, mediante la gestión efectiva de prospectos, negociación, cierre de negocios y seguimiento permanente a las oportunidades comerciales de los eventos y servicios asignados.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Comercial Servicios Empresariales",
     "objetivo": "Asegurar un recaudo oportuno de la cartera generada por las ferias empresariales, alcanzando un porcentaje mínimo del 100% de recuperación dentro de los plazos establecidos por la organización, contribuyendo a la liquidez y sostenibilidad financiera de los eventos. Así mismo, garantizar el diligenciamiento, actualización y entrega oportuna de los formatos de seguimiento comercial, asegurando la confiabilidad de la información para el control de la gestión, el seguimiento de los indicadores y la toma de decisiones del área.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Comercial Servicios Empresariales",
     "objetivo": "Demostrar un alto nivel de trabajo colaborativo, manteniendo una participación activa en el cumplimiento de los objetivos del área, apoyando a los compañeros en la gestión comercial cuando sea requerido, compartiendo información de manera oportuna y contribuyendo al logro de las metas colectivas, alcanzando una evaluación mínima del 95% en el indicador de trabajo en equipo.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1088340027",
   "NOMBRE": "Maria Alejandra Gil Agudelo",
   "CARGO": "COORDINADOR DE COMERCIO EXTERIOR",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Andrea Salazar Nieto",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 97.8,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 97.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Seguimiento a empresas asesoradas",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Empresas que desarrollan un plan, exportan o importan con acompañamiento",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Realización de eventos y/o agendas internacionales",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Reporte de ventas realizadas y proyectadas por los empresarios atendidos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Cumplimiento con los requisitos de certificación de la cámara de comercio de pereira",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Cumplimiento con el ínidice de satisfacción de los empresarios atendidos",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Cumplimiento con el PAT",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Asistencia y participación activa en ferias y eventos cámara",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Comercio Exterior",
     "objetivo": "Cumplimiento con lineamientos y procesos de la cámara",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Andrea Salazar Nieto",
     "cc_evaluador": "1088263837",
     "rol": "Jefe",
     "aspectos": "Maria Alejandra ha mejorado considerablemente los procesos en la coordinación de comercio exterior, tiene iniciativa, resiliencia y apertura a hacer las cosas mejor y diferentes.",
     "recomendaciones": "Es importante que las acciones tengan su respectivo seguimiento para así poder lograr que más empresarios avancen en los procesos de la coordinación.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Andrea Salazar Nieto",
   "COMPLETO": true
  },
  {
   "CC": "1088343545",
   "NOMBRE": "Sarita Duque Contreras",
   "CARGO": "ANALISTA JURÍDICO DEL CENTRO DE CONVENCIONES Y EXPOSICIONES - EXPOFUTURO",
   "AREA": "Secretaría General",
   "JEFE": "Laura Castaño Galeano",
   "COMP_AUTO": 3.62,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.79,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.8,
   "NOTA_FINAL": 97.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista Jurídico Del Centro De Convenciones Y Exposiciones - Expofuturo",
     "objetivo": "Porcentaje de contratos raelizados y tramitados dentro del plazo establecido.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Jurídico Del Centro De Convenciones Y Exposiciones - Expofuturo",
     "objetivo": "Porcentaje de contratos con seguimiento y control realizados dentro de los tiempos establecidos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Jurídico Del Centro De Convenciones Y Exposiciones - Expofuturo",
     "objetivo": "Porcentaje de expedientes y registros contractuales actualizados.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Laura Castaño Galeano",
     "cc_evaluador": "1088336896",
     "rol": "Jefe",
     "aspectos": "Se reconoce su actitud proactiva, la atención al detalle y la seriedad con la que asume sus funciones, así como su disposición para orientar, acompañar y brindar apoyo a los diferentes equipos de trabajo.",
     "recomendaciones": "Como oportunidad de mejora, se sugiere continuar fortaleciendo las habilidades para el manejo del estrés y la regulación emocional ante situaciones de alta exigencia",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Laura Castaño Galeano",
   "COMPLETO": true
  },
  {
   "CC": "1088345543",
   "NOMBRE": "Mateo Caicedo Ocampo",
   "CARGO": "PROFESIONAL DE DESARROLLO REGIONAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.95,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.8,
   "NOTA_FINAL": 99.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional De Desarrollo Regional",
     "objetivo": "Ejecutar y realizar seguimiento a los programas, proyectos y convenios asignados, contribuyendo al cumplimiento de las metas del PAT y la Adenda.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Desarrollo Regional",
     "objetivo": "Garantizar la entrega oportuna de los informes técnicos, financieros y de gestión, así como el control de cronogramas y entregables de los programas a cargo.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Desarrollo Regional",
     "objetivo": "Gestionar la convocatoria, vinculación y acompañamiento de empresarios, manteniendo actualizada la información y el CRM institucional.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1088345857",
   "NOMBRE": "Daniel Alejandro Sanchez Bermudez",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.66,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.69,
   "PUNTAJE_DESEMPENO": 98.0,
   "PUNTAJE_POTENCIAL": 92.3,
   "NOTA_FINAL": 95.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": "Demuestra disposición y actitud de servicio, brindando orientación clara y oportuna a los usuarios.\nDemuestra disposición para asumir nuevos retos, cambios en los procesos y herramientas tecnológicas.",
     "recomendaciones": "Fortalecer el compromiso frente a las tareas y responsabilidades asignadas",
     "fecha": "2026-11-25",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1088351479",
   "NOMBRE": "Yenny Patricia Olarte Quintero",
   "CARGO": "PROFESIONAL 1 TESORERÍA",
   "AREA": "Financiera",
   "JEFE": "Maria Viviana Gallego Duque",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 93.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Tesorería",
     "objetivo": "Realizar los pagos aprobados por la dirección financiera de forma oportuna",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Tesorería",
     "objetivo": "Realizar el archivo en el docflow de las cuentas por pagar.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Tesorería",
     "objetivo": "Emitir saldos y creditos de las entidades financieras",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Maria Viviana Gallego Duque",
   "COMPLETO": true
  },
  {
   "CC": "1088353741",
   "NOMBRE": "Natalia Gallego Buitrago",
   "CARGO": "PROFESIONAL 1 JURIDICO",
   "AREA": "Jurídica de Registros",
   "JEFE": "Sara Díaz Gómez",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.84,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 96.1,
   "NOTA_FINAL": 92.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Juridico",
     "objetivo": "Cumplir oportunamente con los términos legales en los trámites de los Registros Públicos.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Juridico",
     "objetivo": "Brindar una atención al usuario oportuna, eficiente y de calidad, asegurando el cumplimiento de los estándares de servicio definidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sara Díaz Gómez",
     "cc_evaluador": "1088296258",
     "rol": "Jefe",
     "aspectos": "Tiene buenas habilidades de comunicación y relacionamiento interpersonal, muy responsable, tiene compromiso con el trabajo en equipo y disposición para apoyar siempre a sus compañeros.",
     "recomendaciones": null,
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sara Díaz Gómez",
   "COMPLETO": true
  },
  {
   "CC": "1088356630",
   "NOMBRE": "Fayury Andrea Ducuara Agudelo",
   "CARGO": "PROFESIONAL 1 CAC",
   "AREA": "Centro de Arbitraje y Conciliación",
   "JEFE": "Valentina Ramirez Marulanda",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.91,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 98.0,
   "NOTA_FINAL": 97.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Cac",
     "objetivo": "Contribuir administrativa y logisticamente con la prestación de los servicios propios del CAC (Conciliaciones, insolvencias y amigable composición)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Cac",
     "objetivo": "Realizar los ingresos y facturación de los servicios prestados",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Cac",
     "objetivo": "Contribuir en el proceso de realización de diplomados virtuales en conciliación, insolvencia de Persona Natural no Comerciante",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Valentina Ramirez Marulanda",
     "cc_evaluador": "1088302360",
     "rol": "Jefe",
     "aspectos": "Demuestra un gran compromiso y profesionalismo con las labores asignadas contribuyendo a cumplir con las metas del área y a prestar un servicio de calidad a los usuarios",
     "recomendaciones": "Ser mas propositivo cuando se presentan situaciones complejas o inconvenientes",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Valentina Ramirez Marulanda",
   "COMPLETO": true
  },
  {
   "CC": "1089720173",
   "NOMBRE": "Nidia Noelsi Tonuzco Guerrero",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.9,
   "NOTA_FINAL": 98.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "1089747094",
   "NOMBRE": "Maria Elena Betancur López",
   "CARGO": "PROFESIONAL 1 CONTABILIDAD Y CONVENIOS",
   "AREA": "Financiera",
   "JEFE": "Julian Andrés Tabarquino Mapura",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.84,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.83,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 95.8,
   "NOTA_FINAL": 95.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Contabilidad Y Convenios",
     "objetivo": "Realizar la causación de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Contabilidad Y Convenios",
     "objetivo": "Realizar el tratamiento tributario de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Contabilidad Y Convenios",
     "objetivo": "Realizar control contable sobre los hechos economicos de la entidad (Contratos, convenios, legalizaciones, anticipos, inversiones, cartera,etc)",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Contabilidad Y Convenios",
     "objetivo": "Emitir informes solicitados por el jefe de contabilidad y/o director financiero",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Julian Andrés Tabarquino Mapura",
     "cc_evaluador": "1088244163",
     "rol": "Jefe",
     "aspectos": "es cuidadosa en las revisiones de documentos, responsable",
     "recomendaciones": "mejoramiento en los procesos con otras áreas",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Julian Andrés Tabarquino Mapura",
   "COMPLETO": true
  },
  {
   "CC": "1090148071",
   "NOMBRE": "Viviana Andrea Guevara Chalarca",
   "CARGO": "ANALISTA DE CONTABILIDAD",
   "AREA": "Financiera",
   "JEFE": "Julian Andrés Tabarquino Mapura",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.89,
   "PUNTAJE_DESEMPENO": 95.0,
   "PUNTAJE_POTENCIAL": 97.2,
   "NOTA_FINAL": 95.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Realizar la causación de las operaciones economicas de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Realizar el tratamiento tributario de las operaciones economicas de la entidad",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Realizar control contable sobre los hechos economicos de la entidad (Contratos, convenios, legalizaciones, anticipos, inversiones, cartera,etc)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Analista De Contabilidad",
     "objetivo": "Emitir informes solicitados por el jefe de contabilidad y/o director financiero",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Julian Andrés Tabarquino Mapura",
     "cc_evaluador": "1088244163",
     "rol": "Jefe",
     "aspectos": "es paciente, se esmera por aprender, da iniciativas para mejorar con las otras areas.",
     "recomendaciones": "mejoramiento continuo con los procesos a cargo",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Julian Andrés Tabarquino Mapura",
   "COMPLETO": true
  },
  {
   "CC": "1090332801",
   "NOMBRE": "Jhon Edison Aricapa Ladino",
   "CARGO": "CONDUCTOR MENSAJERO PRESIDENCIA",
   "AREA": "Presidencia",
   "JEFE": "Natalia Correa Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.53,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 93.0,
   "NOTA_FINAL": 91.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Conductor Mensajero Presidencia",
     "objetivo": "% de servicios de transporte al presidente ejecutivo, atendidos efectivamente",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Conductor Mensajero Presidencia",
     "objetivo": "% de listas preoperacionales diligenciadas",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Conductor Mensajero Presidencia",
     "objetivo": "% de reportes entregados en término",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Correa Lopez",
   "COMPLETO": true
  },
  {
   "CC": "1091272947",
   "NOMBRE": "Juan Gabriel Ospina Blair",
   "CARGO": "TÉCNICO OPERATIVO 1 DE REGISTROS PÚBLICOS",
   "AREA": "Registros",
   "JEFE": "Valentina Osorio Cifuentes",
   "COMP_AUTO": 2.94,
   "COMP_JEFE": 2.31,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 2.56,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 64.1,
   "NOTA_FINAL": 85.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Solicitudes de medidas cautelares / Total de medidas cautelares asignadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Certificados especiales sin error / Total de certificados especiales) x 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(libros de comercio con error / Total libros radicados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Trámites revisados / Total de trámites asignados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico Operativo 1 De Registros Públicos",
     "objetivo": "(Trámites RUES con error / Total trámites RUES enviados)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.15
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.95
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.75
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.65
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 2.35
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 2.3
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 2.2
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 2.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Valentina Osorio Cifuentes",
     "cc_evaluador": "1088322785",
     "rol": "Jefe",
     "aspectos": "Juan Gabriel es una persona con disposición a ayudar",
     "recomendaciones": "Durante este año Juan Gabriel ha tenido 2 llamados de atención, se ha visto incumpliendo la operatividad de las tareas asignadas, se en cuentra en seguimiento con los compromisos a seguir",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Valentina Osorio Cifuentes",
   "COMPLETO": true
  },
  {
   "CC": "1092915572",
   "NOMBRE": "Eduin Esteban Ramirez Tonusco",
   "CARGO": "AUXILIAR DE COMPRAS 1",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.86,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 96.4,
   "NOTA_FINAL": 96.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Compras 1",
     "objetivo": "% de facturas radicadas en Docxflow con la totalidad de los soportes requeridos y dentro del plazo establecido por el procedimiento.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Compras 1",
     "objetivo": "% de registros de Drive (facturas, contratos marco y controles del área) actualizados y sin inconsistencias.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Compras 1",
     "objetivo": "% de actividades ejecutadas dentro de los tiempos establecidos (aprobación o rechazo de facturas, documentos equivalentes, seguimiento a servicios públicos y demás tareas asignadas).",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "El colaborador cuando se equivoca asume su responsabilidad y da alternativas de la solución al problema.  Su organización en el control de las actividades minimiza el riesgo en sus labores.",
     "recomendaciones": "Sin recomendaciones.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1093228465",
   "NOMBRE": "Mauricio Tabares Gallego",
   "CARGO": "PRODUCTOR AUDIOVISUAL",
   "AREA": "Comunicaciones",
   "JEFE": "Natalia Maria Ocampo Caicedo",
   "COMP_AUTO": 3.38,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.3,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 82.5,
   "NOTA_FINAL": 93.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Productor Audiovisual",
     "objetivo": "Cumplir mínimo 10 videos planeados y establecidos de cada área, feria y evento de la entidad.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Productor Audiovisual",
     "objetivo": "Cumplir con la captura fotográfica y de video de los eventos que la entidad realice o participe. Mínimo 10",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.5
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.2
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.1
    },
    {
     "nombre": "Innovación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.05
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Maria Ocampo Caicedo",
   "COMPLETO": true
  },
  {
   "CC": "1094939568",
   "NOMBRE": "Hellman David Camargo López",
   "CARGO": "DIRECTOR DE PLANEACIÓN",
   "AREA": "Planeación",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.77,
   "COMP_JEFE": 3.45,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.58,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 89.5,
   "NOTA_FINAL": 95.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director De Planeación",
     "objetivo": "Formular, estructurar o actualizar mínimo 12 proyectos y participar, coordinar o brindar apoyo técnico o de gestión en la ejecución de mínimo 3 proyectos durante el periodo, para un total de al menos 15 proyectos gestionados.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Planeación",
     "objetivo": "Elaborar mínimo 12 investigaciones o productos de análisis socioeconómico durante el periodo.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Planeación",
     "objetivo": "Elaborar mínimo 12 productos de información ejecutiva y gestionar, desarrollar o participar en mínimo 4 acciones de articulación o alianzas institucionales con actores públicos, privados, académicos, gremiales o de cooperación durante el periodo.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Innovación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.45
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.3
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "1096036821",
   "NOMBRE": "Daniela Alzate Velez",
   "CARGO": "PROFESIONAL 1 FINANCIERO",
   "AREA": "Financiera",
   "JEFE": "Juan Diego Rendon Idarraga",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.79,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.7,
   "NOTA_FINAL": 97.9,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 Financiero",
     "objetivo": "Realizar los reportes normativos de la Supersociedades",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Financiero",
     "objetivo": "Realizar los reportes normativos de la Contraloría",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Financiero",
     "objetivo": "Realizar los informes financieros mensuales de soporte a la dirección financiera para junta directiva",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 Financiero",
     "objetivo": "Realizar las modificaciones presupuestales aprobadas en el JSP7",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Juan Diego Rendon Idarraga",
     "cc_evaluador": "10006062",
     "rol": "Jefe",
     "aspectos": "funcionaria muy colaborativa, con alta calidad en sus labores y productividad",
     "recomendaciones": "continuar en el proceso de mejora tecnológicas para el proceso y más controles",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Juan Diego Rendon Idarraga",
   "COMPLETO": true
  },
  {
   "CC": "1112769208",
   "NOMBRE": "Johanna Loaiza Mesa",
   "CARGO": "JEFE DE ARTICULACIÓN DE PROGRAMAS REGIONALES",
   "AREA": "Desarrollo Regional",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.65,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.5,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Jefe De Articulación De Programas Regionales",
     "objetivo": "Realizar el seguimiento al cumplimiento del PAT y la Adenda de la Dirección.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Articulación De Programas Regionales",
     "objetivo": "Garantizar la ejecución administrativa y técnica de los programas, proyectos y convenios a su cargo.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Jefe De Articulación De Programas Regionales",
     "objetivo": "Elaborar y entregar oportunamente los informes, documentos contractuales y requerimientos de los programas y convenios.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.87
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "1115062596",
   "NOMBRE": "Edwin Alexis Lozano Morera",
   "CARGO": "AUXILIAR DE MANTENIMIENTO Y LOGÍSTICO EXPOFUTURO 1",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Natalia Marin Cano",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.8,
   "PUNTAJE_DESEMPENO": 86.7,
   "PUNTAJE_POTENCIAL": 95.0,
   "NOTA_FINAL": 90.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo 1",
     "objetivo": "GARANTIZAR LA EJECUCIÓN OPORTUNA DEL MANTENIMIENTO PREVENTIVO Y CORRECTIVO DE LA INFRAESTRUCTURA Y EQUIPOS DEL CENTRO DE CONVENCIONES, MEDIANTE EL CUMPLIMIENTO DEL CRONOGRAMA DE MANTENIMIENTO Y LA ATENCIÓN DE LAS NECESIDADES IDENTIFICADAS.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo 1",
     "objetivo": "GARANTIZAR QUE LA INFRAESTRUCTURA, LOS EQUIPOS Y LOS ESPACIOS DEL CENTRO DE CONVENCIONES SE ENCUENTREN EN CONDICIONES ÓPTIMAS PARA LA REALIZACIÓN DE LOS EVENTOS, MEDIANTE LA ATENCIÓN OPORTUNA DE REQUERIMIENTOS TÉCNICOS Y ADECUACIONES REQUERIDAS.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo 1",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES SOBRE HERRAMIENTAS, MATERIALES, ACTIVOS E INSUMOS DE MANTENIMIENTO, MEDIANTE LA ADMINISTRACIÓN, CUSTODIA, INVENTARIO Y REGISTRO OPORTUNO DE LOS RECURSOS ASIGNADOS, ASEGURANDO SU DISPONIBILIDAD Y ADECUADO USO.",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Marin Cano",
     "cc_evaluador": "1086279810",
     "rol": "Jefe",
     "aspectos": "Se destaca de Edwin su excelente disposición y actitud de servicio, siendo una persona siempre atenta y dispuesta a brindar apoyo a sus compañeros cuando lo necesitan. Se caracteriza por su colaboración, compromiso y voluntad para contribuir al desarrollo de las diferentes actividades. Su disposición para ayudar y trabajar en equipo representa un aporte valioso para el cumplimiento de los objetivos y el buen ambiente laboral.",
     "recomendaciones": "Como oportunidad de mejora, se recomienda fortalecer la atención al detalle y la revisión de las actividades antes de darlas por finalizadas, con el fin de evitar errores, prevenir reprocesos y garantizar la calidad y eficiencia en el desarrollo de sus funciones.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Marin Cano",
   "COMPLETO": true
  },
  {
   "CC": "1192746169",
   "NOMBRE": "Daniela Gonzalez Arteaga",
   "CARGO": "AUXILIAR DE RADICACIÓN Y ARCHIVO",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.41,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.74,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 93.6,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Gestionar la recepción, radicación, distribución y despacho de la correspondencia de la entidad, asegurando el cumplimiento de los procedimientos establecidos y los tiempos definidos para cada trámite",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Garantizar el registro oportuno y correcto de la información relacionada con radicaciones, guías de despacho, comprobantes de entrega, devoluciones y demás soportes en Docxflow y en los controles establecidos por la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Apoyar los procesos de gestion documental y la recepción de evidencias de las ordendes de compra verificando su pertinencia y veracidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Cumplir con el 100% de los procesos archivísticos programados y mantener actualizados el 100% de los instrumentos archivísticos.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Ejecutar al menos el 95% de las actividades definidas en el plan de fortalecimiento de la gestión documental electrónica y la estrategia de Cero Papel implementando estrategias de gestión documental electrónica y de la política de Cero Papel, promoviendo la optimización de los procesos documentales mediante el uso eficiente del aplicativo Docxflow y demás herramientas tecnológicas de la Entidad.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Realizar seguimiento y acompañamiento a las diferentes áreas para garantizar la correcta aplicación de las Tablas de Retención Documental (TRD), promoviendo el cumplimiento de los lineamientos archivísticos institucionales y la mejora continua de los procesos, lograr que al menos el 95 % de las áreas cumplan con la aplicación de las TRD y las directrices de gestión documental.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Administrar el archivo físico y digital de la entidad mediante la correcta aplicación de las Tablas de Retención Documental (TRD), asegurando la organización, conservación, digitalización, transferencias documentales y disponibilidad de la información, preservando su integridad y confidencialidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Atender oportunamente al menos el 98% de las solicitudes documentales dentro de los tiempos definidos por la entidad, manteniendo un nivel de satisfacción de los usuarios internos igual o superior al 95%, cuando aplique",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Radicación Y Archivo",
     "objetivo": "Mantener actualizados los archivos físicos y digitales de la entidad, garantizando el registro oportuno de la información y la disponibilidad de los documentos para consulta, Mantener actualizado el 100% de los registros documentales asignados a ella",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Es una persona comprometida con su trabajo y siempre esta atenta a mejorar el proceso archivistico de la institución adquiriendo nuevos conocimientos.",
     "recomendaciones": null,
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "1192791870",
   "NOMBRE": "Luis Daniel Vargas Muñoz",
   "CARGO": "PROFESIONAL 1 DE GESTIÓN CONTRACTUAL",
   "AREA": "Secretaría General",
   "JEFE": "Laura Castaño Galeano",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.9,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 97.5,
   "NOTA_FINAL": 99.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 1 De Gestión Contractual",
     "objetivo": "Porcentaje de solicitudes revisadas y registradas oportunamente.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 De Gestión Contractual",
     "objetivo": "Porcentaje de facturas tramitadas dentro del plazo establecido.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 1 De Gestión Contractual",
     "objetivo": "Porcentaje de expedientes contractuales actualizados y completos.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Laura Castaño Galeano",
     "cc_evaluador": "1088336896",
     "rol": "Jefe",
     "aspectos": "Se reconoce su actitud proactiva, la atención al detalle y la seriedad con la que asume sus funciones, así como su disposición para orientar, acompañar y brindar apoyo a los diferentes equipos de trabajo.",
     "recomendaciones": "Como oportunidad de mejora, se sugiere continuar fortaleciendo las habilidades para el manejo del estrés y la regulación emocional ante situaciones de alta exigencia, procurando mantener la calma, priorizar adecuadamente las tareas y afrontar los retos cotidianos con serenidad y equilibrio.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Laura Castaño Galeano",
   "COMPLETO": true
  },
  {
   "CC": "1597821",
   "NOMBRE": "Yohan Manuel Perez Espinosa",
   "CARGO": "AUXILIAR DE MANTENIMIENTO Y LOGÍSTICO EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Natalia Marin Cano",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.5,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.65,
   "PUNTAJE_DESEMPENO": 83.3,
   "PUNTAJE_POTENCIAL": 91.3,
   "NOTA_FINAL": 86.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR LA EJECUCIÓN OPORTUNA Y EFICIENTE DE LAS ACTIVIDADES LOGÍSTICAS DE MONTAJE, DESARROLLO Y DESMONTAJE DE LOS EVENTOS, ASEGURANDO EL CUMPLIMIENTO DE LA PROGRAMACIÓN, LOS REQUERIMIENTOS DEL CLIENTE Y LAS CONDICIONES OPERATIVAS DEFINIDAS PARA CADA EVENTO.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR QUE LA INFRAESTRUCTURA, LOS ESPACIOS, EL MOBILIARIO Y LOS EQUIPOS ASIGNADOS PARA LOS EVENTOS SE ENCUENTREN EN CONDICIONES ÓPTIMAS ANTES, DURANTE Y DESPUÉS DE SU EJECUCIÓN, MEDIANTE LA ATENCIÓN OPORTUNA DE REQUERIMIENTOS LOGÍSTICOS Y DE MANTENIMIENTO BÁSICO.",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES SOBRE ACTIVOS, MOBILIARIO, EQUIPOS, HERRAMIENTAS E INSUMOS ASIGNADOS PARA LA OPERACIÓN LOGÍSTICA, MEDIANTE EL ADECUADO REGISTRO, CUSTODIA, INVENTARIO, ALMACENAMIENTO Y REPORTE OPORTUNO DE NOVEDADES, ASEGURANDO SU DISPONIBILIDAD Y CORRECTO ESTADO PARA LA EJECUCIÓN DE LOS EVENTOS.",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Marin Cano",
   "COMPLETO": true
  },
  {
   "CC": "16840379",
   "NOMBRE": "Adrian Serna Marin",
   "CARGO": "DIRECTOR DESARROLLO REGIONAL",
   "AREA": "Desarrollo Regional",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.75,
   "COMP_JEFE": 3.88,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.6,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director Desarrollo Regional",
     "objetivo": "Liderar la gestión de la Dirección de Desarrollo Regional mediante el seguimiento al desempeño del equipo y la presentación oportuna de los resultados de gestión.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Desarrollo Regional",
     "objetivo": "Garantizar el cumplimiento de los indicadores del PAT y la Adenda de la Dirección de Desarrollo Regional",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Desarrollo Regional",
     "objetivo": "Dirigir la ejecución de los programas, proyectos y convenios de la Dirección de Desarrollo Regional, asegurando el cumplimiento de las metas",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "18516703",
   "NOMBRE": "Diego Fernando Ospina Giraldo",
   "CARGO": "SUPERVISOR DE MANTENIMIENTO Y CONTROL DE ACTIVOS",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.87,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.92,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.1,
   "NOTA_FINAL": 99.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Supervisor De Mantenimiento Y Control De Activos",
     "objetivo": "Garantizar el cumplimiento de los cronogras de mantenimiento y control de los activos de la camara de comercio, sus sedes y expofuturo ( # pro./ # ejecutado)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Supervisor De Mantenimiento Y Control De Activos",
     "objetivo": "entregar informes de Gestion a la direccion administrativa del periodo (# de informes solicitados / # de informes entregados)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Supervisor De Mantenimiento Y Control De Activos",
     "objetivo": "Cargar las solicitudes adicionales solicitadas de mantenimento, adecuacion y correccion en la plataforma XXXX ( # de solicitas / # de solicitudes relizadas)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "Compromiso con su trabajo y con la institución para que las tareas que tenga se realicen de la mejor manera.",
     "recomendaciones": "Debe ser mas juicioso tomando nota de las actividades a realizar por fuera del cronograma de mantenimiento.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "24415340",
   "NOMBRE": "Jady Yurany López Berrio",
   "CARGO": "ASESOR DE REGISTROS SEDES",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.25,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.55,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 88.8,
   "NOTA_FINAL": 95.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Resultado obtenido / Meta asignada) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Inscripciones sin errores / Total de inscripciones realizadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": "Mantiene una actitud colaborativa y disposición para apoyar las necesidades del equipo",
     "recomendaciones": "Continuar fortaleciendo los conocimientos sobre los procedimientos y actualizaciones registrales.\nFortalecer la organización y priorización de las actividades para optimizar los tiempos de respuesta.\nReforzar la revisión de los trámites y/o actividades antes de su finalización, con el propósito de prevenir errores y reprocesos\nFortalecer la planificación y organización de las actividades pendientes, procurando dejar al día la bandeja de trámites antes de iniciar el período de vacaciones, con el fin de garantizar la continuidad del servicio y facilitar el seguimiento de los trámites durante su ausencia.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "24529231",
   "NOMBRE": "Julieta Hernandez Herrera",
   "CARGO": "ASESOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.97,
   "COMP_JEFE": 3.59,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.74,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 93.6,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de turnos atendidos dentro del tiempo establecido / Total de turnos atendidos) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": "Cuenta con conocimientos de los procesos registrales y demuestra capacidad para orientar a los comerciantes.",
     "recomendaciones": "Fortalecer la agilidad en la atención y gestión de los trámites, manteniendo la calidad del servicio.\nDemostrar mayor iniciativa en la identificación de necesidades y propuestas de mejora en los procesos.\nContinuar desarrollando habilidades en el manejo de las herramientas y canales virtuales de atención.\nFortalecer la capacidad de adaptación a los cambios en los procesos, procedimientos y dinámicas de trabajo, mostrando una actitud abierta y positiva frente a nuevas directrices y formas de realizar las actividades, con el fin de contribuir al mejoramiento continuo y al cumplimiento de los objetivos del área.\nMejorar el seguimiento a las actividades adicionales, garantizando su gestión oportuna.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "24552896",
   "NOMBRE": "Shirley Karina Quintero Naranjo",
   "CARGO": "ASESOR DE REGISTROS SEDES",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.84,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.77,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.2,
   "NOTA_FINAL": 97.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Resultado obtenido / Meta asignada) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Inscripciones sin errores / Total de inscripciones realizadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Milena Arcila Palacio",
     "cc_evaluador": "1088248046",
     "rol": "Jefe",
     "aspectos": "Se destaca por su disposición y actitud de servicio, brindando orientación clara y oportuna a los usuarios.",
     "recomendaciones": "Reforzar la revisión del cuadre y consignación antes de su finalización, con el propósito de prevenir errores y reprocesos.",
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "24766900",
   "NOMBRE": "Lina Yaneth Palacio Garcia",
   "CARGO": "ASESOR DE REGISTROS SEDES",
   "AREA": "Registros",
   "JEFE": "Milena Arcila Palacio",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 4.0,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 100.0,
   "NOTA_FINAL": 100.0,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Resultado obtenido / Meta asignada) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Inscripciones sin errores / Total de inscripciones realizadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor De Registros Sedes",
     "objetivo": "(Trámites sin error / Total de trámites) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Milena Arcila Palacio",
   "COMPLETO": true
  },
  {
   "CC": "30301244",
   "NOMBRE": "Carmen Elena Vallejo Garcia",
   "CARGO": "AUXILIAR DE SERVICIOS GENERALES",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.72,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.83,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.8,
   "NOTA_FINAL": 98.3,
   "FUENTE_INDICADORES": "simbolico",
   "INDICADORES": [
    {
     "grupo": "Sin indicadores en el cargo · 100 simbólico para el 9-Box",
     "objetivo": "El cargo no tiene indicadores definidos (valor simbólico)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "30403905",
   "NOMBRE": "Alejandra López Angel",
   "CARGO": "COORDINADOR DE ESTRATEGIAS TURÍSTICAS",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Andrea Salazar Nieto",
   "COMP_AUTO": 3.81,
   "COMP_JEFE": 3.66,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 93.0,
   "NOTA_FINAL": 97.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Número de empresas vinculadas a actividades del clúster",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Talleres, ruedas, capacitaciones realizadas",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Número de asistentes acumulados",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Número de iniciativas ejecutadas entre empresas y aliados",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Seguimiento a los procesos de acompañamiento de empresarios del clúster",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Cumplimiento con el PAT",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Asistencia y participación activa en ferias y eventos cámara",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador De Estrategias Turísticas",
     "objetivo": "Cumplimiento con lineamientos y procesos de la cámara",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Toma de decisiones",
     "grupo": "Competencias Especificas",
     "puntaje": 3.45
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Andrea Salazar Nieto",
     "cc_evaluador": "1088263837",
     "rol": "Jefe",
     "aspectos": "Alejandra ha tenido un crecimiento importante este año, se destaca su actitud más abierta al trabajo en equipo, y su gestión que ha sido más minuciosa",
     "recomendaciones": "Considero que puede seguir mejorando en la toma de decisiones en procesos  operativos, debe perder el miedo de pasar de la idea a la acción, aún cuando no tenemos toda la información, ni todas las herramientas para actuar.",
     "fecha": "2026-11-23",
     "acciones": []
    }
   ],
   "REPORTA_A": "Andrea Salazar Nieto",
   "COMPLETO": true
  },
  {
   "CC": "31435576",
   "NOMBRE": "Maria Viviana Gallego Duque",
   "CARGO": "TESORERA",
   "AREA": "Financiera",
   "JEFE": "Juan Diego Rendon Idarraga",
   "COMP_AUTO": 3.9,
   "COMP_JEFE": 3.45,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.63,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 90.8,
   "NOTA_FINAL": 96.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Tesorera",
     "objetivo": "Realizar la causación de los ingresos mensuales",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tesorera",
     "objetivo": "Verificar del Drive de ingresos de áreas para el debido registro contable",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tesorera",
     "objetivo": "Coordinar las operaciones bancarias solicitadas por la dirección financiera",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Tesorera",
     "objetivo": "Hacer control sobre el movimiento de tulas y los cuadres de caja del área de registros",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.1
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Juan Diego Rendon Idarraga",
     "cc_evaluador": "10006062",
     "rol": "Jefe",
     "aspectos": "MANTIENE UNA ACTITUD POSITIVA FRENTE A LO RETOS Y BUSCA MEJORAS EN SU AREA DE FORMA COLECTIVA",
     "recomendaciones": "CONITUAR EXPLORANDO POSIBILIDADES DE MEJORAS ESPECIALMENTE TECNOLOGICAS Y DE CONTROL, TRABAJAR MANCOMUNADAMENTE CON CONTABILIDAD",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Juan Diego Rendon Idarraga",
   "COMPLETO": true
  },
  {
   "CC": "31995241",
   "NOMBRE": "Gloria Patricia Duque",
   "CARGO": "TECNICO DE DIGITACION",
   "AREA": "Registros Públicos",
   "JEFE": "Valentina Osorio Cifuentes",
   "COMP_AUTO": 3.94,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 99.4,
   "FUENTE_INDICADORES": "enviado",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Técnico en Digitación",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) (meta 90%)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico en Digitación",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) (meta 100%)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico en Digitación",
     "objetivo": "(Trámites sin error / Total de trámites) × 100 (meta 90%)",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Técnico en Digitación",
     "objetivo": "(Certificados especiales sin error / Total de certificados especiales) x 100 (meta 90%)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Valentina Osorio Cifuentes",
     "cc_evaluador": "1088322785",
     "rol": "Jefe",
     "aspectos": "Gloria a demostrado tener una capacidad ejemplear para pasar sus conocimientos al resto del equipo de trabajo, sus niveles de errores siempre han sido bajos y se esfuerza por cumplir con las tareas asignadas en la mayor brevedad de tiempo. Tiene buena relación con los compañeros",
     "recomendaciones": null,
     "fecha": "2026-11-24",
     "acciones": []
    }
   ],
   "REPORTA_A": "Valentina Osorio Cifuentes",
   "COMPLETO": true
  },
  {
   "CC": "32744325",
   "NOMBRE": "Luz Elena Triana Correa",
   "CARGO": "COORDINADOR OPERATIVO SERVICIOS EMPRESARIALES",
   "AREA": "Servicios Empresariales",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.66,
   "COMP_JEFE": 3.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.82,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 95.6,
   "NOTA_FINAL": 98.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Operativo Servicios Empresariales",
     "objetivo": "Alcanzar un cumplimiento mínimo del 95% del presupuesto anual asignado de $110.000.000, mediante la gestión efectiva de prospectos, la negociación y cierre de negocios, el seguimiento permanente a las oportunidades comerciales y la fidelización de clientes para el cumplimiento de las metas establecidas.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Operativo Servicios Empresariales",
     "objetivo": "Asegurar un recaudo oportuno de la cartera generada por las ferias empresariales, alcanzando un porcentaje mínimo del 100% de recuperación dentro de los plazos establecidos por la organización, contribuyendo a la liquidez y sostenibilidad financiera de los eventos. Así mismo, garantizar el diligenciamiento, actualización y entrega oportuna de los formatos de seguimiento comercial, asegurando la confiabilidad de la información para el control de la gestión, el seguimiento de los indicadores y la toma de decisiones del área.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Operativo Servicios Empresariales",
     "objetivo": "Demostrar un alto nivel de trabajo colaborativo, manteniendo una participación activa en el cumplimiento de los objetivos del área, apoyando a los compañeros en la gestión comercial cuando sea requerido, compartiendo información de manera oportuna y contribuyendo al logro de las metas colectivas, alcanzando una evaluación mínima del 95% en el indicador de trabajo en equipo.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "41934398",
   "NOMBRE": "Fany Giraldo Ocampo",
   "CARGO": "COORDINADOR COMECIAL SERVICIOS EMPRESARIALES",
   "AREA": "Servicios Empresariales",
   "JEFE": "Adrian Serna Marin",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.94,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.4,
   "NOTA_FINAL": 99.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Coordinador Comecial Servicios Empresariales",
     "objetivo": "Garantizar el cumplimiento del presupuesto anual asignado para las ferias empresariales, por un valor de $910.000.000, alcanzando un cumplimiento mínimo del 95% de la meta establecida mediante la ejecución de estrategias comerciales y el seguimiento permanente a las oportunidades de negocio",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Comecial Servicios Empresariales",
     "objetivo": "Asegurar un recaudo oportuno de la cartera generada por las ferias empresariales, alcanzando un porcentaje mínimo del 100% de recuperación dentro de los plazos establecidos por la organización, contribuyendo a la liquidez y sostenibilidad financiera de los eventos. Así mismo, garantizar el diligenciamiento, actualización y entrega oportuna de los formatos de seguimiento comercial, asegurando la confiabilidad de la información para el control de la gestión, el seguimiento de los indicadores y la toma de decisiones del área.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Coordinador Comecial Servicios Empresariales",
     "objetivo": "Garantizar el 95% de cumplimiento del plan de gestión comercial y operativa de las ferias empresariales, mediante el acompañamiento permanente al equipo comercial para el cierre de negocios, la elaboración y revisión de propuestas comerciales, el seguimiento a los indicadores de gestión, la coordinación del montaje comercial (carpetas de logos, requerimientos técnicos y documentación de expositores) y la articulación de los procesos de facturación y recaudo.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Negociación",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Persuasión",
     "grupo": "Competencias Especificas",
     "puntaje": 3.73
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Adrian Serna Marin",
   "COMPLETO": true
  },
  {
   "CC": "42014572",
   "NOMBRE": "Elizabeth Duque Palacio",
   "CARGO": "PROFESIONAL 2 JURÍDICO",
   "AREA": "Jurídica de Registros",
   "JEFE": "Sara Díaz Gómez",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 3.75,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.72,
   "PUNTAJE_DESEMPENO": 90.0,
   "PUNTAJE_POTENCIAL": 93.1,
   "NOTA_FINAL": 91.2,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional 2 Jurídico",
     "objetivo": "Cumplir oportunamente con los términos legales en los trámites de los Registros Públicos.",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional 2 Jurídico",
     "objetivo": "Brindar una atención al usuario oportuna, eficiente y de calidad, asegurando el cumplimiento de los estándares de servicio definidos por la entidad.",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.15
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Sara Díaz Gómez",
     "cc_evaluador": "1088296258",
     "rol": "Jefe",
     "aspectos": "Fortalezas a resaltar amabilidad, excelente orientación al usuario, claridad en la información, responsabilidad, conocimiento de los procesos",
     "recomendaciones": "Fortalecer la capacidad para mantener la calma y una actitud positiva ante situaciones de alta demanda o presión laboral.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Sara Díaz Gómez",
   "COMPLETO": true
  },
  {
   "CC": "42067433",
   "NOMBRE": "Angela Maria Estrada Gonzalez",
   "CARGO": "DIRECTOR ADMINISTRATIVO",
   "AREA": "Administrativo",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.68,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.74,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 93.5,
   "NOTA_FINAL": 97.4,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director Administrativo",
     "objetivo": "Valida y aprobar todas las compras de bienes y/o servicios de la Cámara de Comercio, verificando la necesidad y pertinencia de estas y que las evidencias y documentación que la acompañan sean las necesarias para el cumplimiento del procedimiento.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Administrativo",
     "objetivo": "Velar por el cargue oportuno de todas las compras según el requerimiento a SECOP1. De acuerdo a procedimiento.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Administrativo",
     "objetivo": "Velar por que todas las necesidades de infraestructura tecnologica se cumplan de manera oportuna para que los procesos sean rapidos y pertinentes",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Administrativo",
     "objetivo": "Que el proceso de Gestión Documental se cumpla bajo los lineamientos del Archivo General de La Nación y velar porque el proceso de Cero Papel se cumpla dentro de la Institución",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director Administrativo",
     "objetivo": "Velar por que todos los eventos de la Cámara cumplan con los lineamientos trazados en temas de logística y estetica de los mismos.",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.8
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.75
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "42091620",
   "NOMBRE": "Sandra María García Tobon",
   "CARGO": "PROFESIONAL DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.9,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.36,
   "PUNTAJE_DESEMPENO": 80.0,
   "PUNTAJE_POTENCIAL": 84.0,
   "NOTA_FINAL": 81.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Registros",
     "objetivo": "(Peticiones respondidas dentro del término / Total de peticiones asignadas) × 100",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Registros",
     "objetivo": "Informes entregados / Informes solicitados",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.3
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.3
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.27
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "42135051",
   "NOMBRE": "Martha Islena Lazo Castaño",
   "CARGO": "AUXILIAR DE SERVICIOS GENERALES",
   "AREA": "Administrativo",
   "JEFE": "Angela Maria Estrada Gonzalez",
   "COMP_AUTO": 3.69,
   "COMP_JEFE": 4.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.88,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.9,
   "NOTA_FINAL": 98.8,
   "FUENTE_INDICADORES": "simbolico",
   "INDICADORES": [
    {
     "grupo": "Sin indicadores en el cargo · 100 simbólico para el 9-Box",
     "objetivo": "El cargo no tiene indicadores definidos (valor simbólico)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Angela Maria Estrada Gonzalez",
     "cc_evaluador": "42067433",
     "rol": "Jefe",
     "aspectos": "ES UNA PERSONA COMPROMETIDA CON SU TRABAJO Y CON LA INSTITUCIÓN.  TIENE UN EXCELENTE TRABAJO COLABORATIVO.",
     "recomendaciones": null,
     "fecha": "2026-11-27",
     "acciones": []
    }
   ],
   "REPORTA_A": "Angela Maria Estrada Gonzalez",
   "COMPLETO": true
  },
  {
   "CC": "42142809",
   "NOMBRE": "Juliana Buritica Ruíz",
   "CARGO": "ANALISTA ADMINISTRATIVA DE REGISTROS",
   "AREA": "Registros Públicos",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.78,
   "COMP_JEFE": 3.0,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.31,
   "PUNTAJE_DESEMPENO": 80.0,
   "PUNTAJE_POTENCIAL": 82.8,
   "NOTA_FINAL": 81.1,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Analista Administrativa De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) 58.676",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Administrativa De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Administrativa De Registros",
     "objetivo": "(Peticiones respondidas dentro del término / Total de peticiones asignadas) × 100",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Analista Administrativa De Registros",
     "objetivo": "Cumplimiento del presupuesto asignado / Presupuesto asignado",
     "calificacion": 80.0,
     "pct": 80.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.3
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.2
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.2
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "42150398",
   "NOMBRE": "Yeimmy Rosa Grajales",
   "CARGO": "AUXILIAR SERVICIOS GENERALES PRESIDENCIA",
   "AREA": "Presidencia",
   "JEFE": "Natalia Correa Lopez",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 2.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.36,
   "PUNTAJE_DESEMPENO": 86.7,
   "PUNTAJE_POTENCIAL": 84.1,
   "NOTA_FINAL": 85.7,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar Servicios Generales Presidencia",
     "objetivo": "% de cumplimiento del servicio de aseo del cuarto piso",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Servicios Generales Presidencia",
     "objetivo": "% de reportes de horas extras entregados en el plazo",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar Servicios Generales Presidencia",
     "objetivo": "% de reuniones atendidas",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Correa Lopez",
   "COMPLETO": true
  },
  {
   "CC": "42154127",
   "NOMBRE": "Yulieth Andrea Zapata Mozo",
   "CARGO": "ASESOR ESPECIALIZADO CAE",
   "AREA": "Registros",
   "JEFE": "Yeison Andrés Rivas Ospina",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.98,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 99.5,
   "NOTA_FINAL": 99.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) 9.349",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Asesorías brindadas / Total de asesorías) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "(Número de matrículas enviadas / Total de matrículas enviadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites virtuales realizados / Total de trámites virtuales realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de trámites RUES realizados / Total de trámites RUES realizados) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Asesor Especializado Cae",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Andrés Rivas Ospina",
   "COMPLETO": true
  },
  {
   "CC": "42155680",
   "NOMBRE": "Lina Constanza Garcia Mejia",
   "CARGO": "PRO ADMON Y COMERCIAL AGENCIA DE PROMOCIÓN",
   "AREA": "Agencia de Promoción de Pereira y Risaralda",
   "JEFE": "Andrea Salazar Nieto",
   "COMP_AUTO": 3.65,
   "COMP_JEFE": 3.68,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.66,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 91.6,
   "NOTA_FINAL": 96.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Pro Admon Y Comercial Agencia De Promoción",
     "objetivo": "Realizar encuestas de satisfacción a los miembros del bureau",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Pro Admon Y Comercial Agencia De Promoción",
     "objetivo": "Cumplimiento con el PAT",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Pro Admon Y Comercial Agencia De Promoción",
     "objetivo": "Asistencia y participación activa en ferias y eventos cámara",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Pro Admon Y Comercial Agencia De Promoción",
     "objetivo": "Cumplimiento con lineamientos y procesos de la cámara",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Responsabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Control de actividades",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.75
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.67
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.65
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.5
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.35
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Andrea Salazar Nieto",
     "cc_evaluador": "1088263837",
     "rol": "Jefe",
     "aspectos": "Lina es minuciosa con su trabajo, realiza de manera adecuada las actividades que se le solicita, es organizada y conoce el funcionamiento de la Agencia",
     "recomendaciones": "Es importante que Lina explore sus diferentes capacidades en otras actividades que se pueden desarrollar desde turismo y/o inversión, que pueda aperturarse a acciones más comerciales y de participación en espacios públicos con los empresarios de la Cámara.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Andrea Salazar Nieto",
   "COMPLETO": true
  },
  {
   "CC": "42157698",
   "NOMBRE": "Karina Gonzales Palma",
   "CARGO": "DIRECTOR DE REGISTROS",
   "AREA": "Registros",
   "JEFE": "Pamela Ríos López",
   "COMP_AUTO": null,
   "COMP_JEFE": 2.03,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "jefe": 100.0
   },
   "COMP_ESCALA": 2.03,
   "PUNTAJE_DESEMPENO": 91.7,
   "PUNTAJE_POTENCIAL": 50.8,
   "NOTA_FINAL": 75.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director De Registros",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) META: Matriculas 9.349",
     "calificacion": 80.0,
     "pct": 80.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Registros",
     "objetivo": "Cumplimiento de la meta de Renovaciones (PAT) META: Renovaciones 58.676",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Registros",
     "objetivo": "Cumplimiento de la meta de presupuesto del ingresos por los trámites de Registros Públicos META: Presupuesto Ingreso Públicos $23.195.829.624",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Registros",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) META: 121 afiliaciones",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Registros",
     "objetivo": "Cumplimiento del presupuesto asignado / Presupuesto asignado META: $129.979.857",
     "calificacion": 90.0,
     "pct": 90.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Registros",
     "objetivo": "Cumplimiento de la meta de las acciones o estrategias para promocionar los trámites virttuales CCP META: 250 acciones",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.5
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 2.25
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.25
    },
    {
     "nombre": "Enfoque a resultados",
     "grupo": "Competencias Especificas",
     "puntaje": 2.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 2.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 2.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 1.75
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 1.5
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Pamela Ríos López",
     "cc_evaluador": "1088292647",
     "rol": "Jefe",
     "aspectos": "Se reconoce que es una persona de temperamento tranquilo y pacífico, que suele mantener una actitud reservada y prudente frente a las diferentes situaciones.",
     "recomendaciones": "Se le invita a fortalecer sus habilidades de comunicación, relacionamiento e interacción con sus compañeros, promoviendo una mayor cercanía, apertura y disposición para el trabajo en equipo.",
     "fecha": "2026-11-20",
     "acciones": []
    }
   ],
   "REPORTA_A": "Pamela Ríos López",
   "COMPLETO": true
  },
  {
   "CC": "42159415",
   "NOMBRE": "Nathalie Hurtado López",
   "CARGO": "PERIODISTA",
   "AREA": "Registros",
   "JEFE": "Natalia Maria Ocampo Caicedo",
   "COMP_AUTO": 3.42,
   "COMP_JEFE": 3.48,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.46,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 86.5,
   "NOTA_FINAL": 94.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Periodista",
     "objetivo": "Dar seguimiento a mínimo 20 Capacitaciones, charlas, ruedas de negocios entre otras, para apoyar las convocatorias a través envíos masivos y boletines.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Periodista",
     "objetivo": "Programar y coordinar entrevistas con mínimo 10 medios de comunicación y los directivos de las diferentes áreas de la CCP, para la promoción de las diferentes actividades y ferias de la entidad, además de enviarles material de manera constante, para la promoción de las diferentes actividades.",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Periodista",
     "objetivo": "Redactar los textos para diferentes necesitades que tiene la CCP como cuñas y menciones o los que se utilizan en las plantillas de los envíos masivos como mailing, mensajes de texto y whatsapp de diferentes campañas, además de la redacción de las resoluciones de felicitación, aniversario, duelo, cuando lo requieran. En mínimo 5 áreas",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 3.87
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.5
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.5
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.35
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.0
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Natalia Maria Ocampo Caicedo",
   "COMPLETO": true
  },
  {
   "CC": "42161252",
   "NOMBRE": "Luz Adriana Vergara",
   "CARGO": "LÍDER DE NÓMINA Y SEGURIDAD SOCIAL",
   "AREA": "Gestión Humana",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.77,
   "COMP_JEFE": 2.9,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.25,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 81.3,
   "NOTA_FINAL": 92.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Líder De Nómina Y Seguridad Social",
     "objetivo": "Cumplimiento en la liquidación de nómina",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Líder De Nómina Y Seguridad Social",
     "objetivo": "Cumplimiento en la liquidación de la Seguridad social",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Líder De Nómina Y Seguridad Social",
     "objetivo": "Cumplimiento en la liquidación de prestaciones sociales",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.6
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.4
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.3
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.15
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.0
    },
    {
     "nombre": "Planeación",
     "grupo": "Competencias Especificas",
     "puntaje": 2.87
    },
    {
     "nombre": "Análisis de problemas",
     "grupo": "Competencias Especificas",
     "puntaje": 2.75
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Aristizabal Ospina",
     "cc_evaluador": "75108181",
     "rol": "Jefe",
     "aspectos": "Es una persona leal, comprometida con las labores, demuestra dedicación a lo que hace",
     "recomendaciones": "debe tener la capacidad de aceptar los errores,  apertura al cambio.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  },
  {
   "CC": "75108181",
   "NOMBRE": "Yeison Aristizabal Ospina",
   "CARGO": "DIRECTOR DE GESTIÓN HUMANA",
   "AREA": "Gestión Humana",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.84,
   "COMP_JEFE": 3.69,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.75,
   "PUNTAJE_DESEMPENO": 96.7,
   "PUNTAJE_POTENCIAL": 93.8,
   "NOTA_FINAL": 95.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Director De Gestión Humana",
     "objetivo": "Evaluacion de desempeño resultado Cámara de Comercio superior al 80%",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Gestión Humana",
     "objetivo": "Cumplir con el plan anual de formacion de la entidad",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Director De Gestión Humana",
     "objetivo": "Cumplir con el 90% de satisfaccion en la evaluación de clima organizacional",
     "calificacion": 90.0,
     "pct": 90.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.8
    },
    {
     "nombre": "Adaptabilidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 3.4
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "79954146",
   "NOMBRE": "Carlos Rafael Gonzalez Mariño",
   "CARGO": "GERENTE CENTRO DE CONVENCIONES EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Jorge Ivan Ramirez Cadavid",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.69,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.78,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 94.4,
   "NOTA_FINAL": 97.8,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Gerente Centro De Convenciones Expofuturo",
     "objetivo": "% DE CUMPLIMIENTO DEL PRESUPUESTO DE GASTOS Y/O MARGEN DE RENTABILIDAD DE LOS EVENTOS",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Centro De Convenciones Expofuturo",
     "objetivo": "% DE CUMPLIMIENTO DEL PRESUPUESTO DE INGRESOS Y RESULTADO OPERACIONAL DEL CENTRO DE CONVENCIONES",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Gerente Centro De Convenciones Expofuturo",
     "objetivo": "% DE CUMPLIMIENTO DE LA META ANUAL DE EVENTOS E INGRESOS POR COMERCIALIZACIÓN",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones públicas",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Liderazgo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.7
    },
    {
     "nombre": "Análisis de problemas",
     "grupo": "Competencias Especificas",
     "puntaje": 3.65
    },
    {
     "nombre": "Pensamiento estratégico",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.55
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Jorge Ivan Ramirez Cadavid",
   "COMPLETO": true
  },
  {
   "CC": "85152245",
   "NOMBRE": "Edgar Alejandro Torres Triana",
   "CARGO": "ORIENTADOR CAE",
   "AREA": "Registros",
   "JEFE": "Yeison Andrés Rivas Ospina",
   "COMP_AUTO": 3.88,
   "COMP_JEFE": 3.97,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.93,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 98.3,
   "NOTA_FINAL": 99.3,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Orientador Cae",
     "objetivo": "Cumplimiento de la meta de matrículas mercantiles (PAT) 9.349",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Orientador Cae",
     "objetivo": "Cumplimiento de la meta de Afiliaciones al Programa Afiliado Preferencial (PAT) 121",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Orientador Cae",
     "objetivo": "(Asesorías brindadas / Total de asesorías) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Orientador Cae",
     "objetivo": "Número de llamadas telefónicas realizadas / Total de capacitaciones y asesorías virtuales programadas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Orientador Cae",
     "objetivo": "Número de calificaciones \"Excelente\" / Total de calificaciones recibidas) × 100",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.9
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.85
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Yeison Andrés Rivas Ospina",
     "cc_evaluador": "1088264776",
     "rol": "Jefe",
     "aspectos": "Trabajo en equipo, compromiso, responsabilidad, disposición, respeto.",
     "recomendaciones": "Autocontrol y un poco más de agilidad con los proceso.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Yeison Andrés Rivas Ospina",
   "COMPLETO": true
  },
  {
   "CC": "9860215",
   "NOMBRE": "Renso Heliberto Tangarife Vasquez",
   "CARGO": "AUXILIAR DE MANTENIMIENTO Y LOGÍSTICO EXPOFUTURO",
   "AREA": "Centro de Convenciones Expofuturo",
   "JEFE": "Natalia Marin Cano",
   "COMP_AUTO": 4.0,
   "COMP_JEFE": 2.94,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.36,
   "PUNTAJE_DESEMPENO": 70.0,
   "PUNTAJE_POTENCIAL": 84.1,
   "NOTA_FINAL": 75.6,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR LA EJECUCIÓN OPORTUNA Y EFICIENTE DE LAS ACTIVIDADES LOGÍSTICAS DE MONTAJE, DESARROLLO Y DESMONTAJE DE LOS EVENTOS, ASEGURANDO EL CUMPLIMIENTO DE LA PROGRAMACIÓN, LOS REQUERIMIENTOS DEL CLIENTE Y LAS CONDICIONES OPERATIVAS DEFINIDAS PARA CADA EVENTO.",
     "calificacion": 70.0,
     "pct": 70.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR QUE LA INFRAESTRUCTURA, LOS ESPACIOS, EL MOBILIARIO Y LOS EQUIPOS ASIGNADOS PARA LOS EVENTOS SE ENCUENTREN EN CONDICIONES ÓPTIMAS ANTES, DURANTE Y DESPUÉS DE SU EJECUCIÓN, MEDIANTE LA ATENCIÓN OPORTUNA DE REQUERIMIENTOS LOGÍSTICOS Y DE MANTENIMIENTO BÁSICO.",
     "calificacion": 70.0,
     "pct": 70.0
    },
    {
     "grupo": "Indicadores del cargo · Auxiliar De Mantenimiento Y Logístico Expofuturo",
     "objetivo": "GARANTIZAR LA EFECTIVIDAD DE LOS CONTROLES SOBRE ACTIVOS, MOBILIARIO, EQUIPOS, HERRAMIENTAS E INSUMOS ASIGNADOS PARA LA OPERACIÓN LOGÍSTICA, MEDIANTE EL ADECUADO REGISTRO, CUSTODIA, INVENTARIO, ALMACENAMIENTO Y REPORTE OPORTUNO DE NOVEDADES, ASEGURANDO SU DISPONIBILIDAD Y CORRECTO ESTADO PARA LA EJECUCIÓN DE LOS EVENTOS.",
     "calificacion": 70.0,
     "pct": 70.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.85
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Enfoque a la calidad",
     "grupo": "Competencias Especificas",
     "puntaje": 3.55
    },
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Organización",
     "grupo": "Competencias Especificas",
     "puntaje": 3.25
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.25
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 2.95
    }
   ],
   "FOTO": "",
   "FEEDBACK": [
    {
     "evaluador": "Natalia Marin Cano",
     "cc_evaluador": "1086279810",
     "rol": "Jefe",
     "aspectos": "Se reconoce la disposición y el compromiso de Renson para apoyar las diferentes actividades y necesidades que se presentan en el Centro de Convenciones. Como oportunidad de mejora, se recomienda fortalecer el cuidado y la atención sobre los equipos disponibles, realizando revisiones más rigurosas y constantes para prevenir fallas y garantizar su adecuado funcionamiento. Asimismo, es importante fortalecer la cercanía y disposición hacia el cliente, brindando un acompañamiento más oportuno y proactivo que permita atender sus requerimientos, identificar posibles dificultades y ofrecer soluciones efectivas. Esto contribuirá a mejorar la calidad del servicio y al buen desarrollo de los eventos.",
     "recomendaciones": "Se recomienda fortalecer la atención y el cuidado de los equipos y recursos disponibles, realizando revisiones más detalladas y constantes para prevenir posibles fallas y garantizar su buen funcionamiento. Asimismo, es importante mejorar la disposición y el acompañamiento al cliente, procurando estar más atentos a sus necesidades y requerimientos, con el fin de brindar respuestas oportunas, soluciones efectivas y una mejor experiencia durante el desarrollo de los eventos. Estos aspectos contribuirán a fortalecer su desempeño profesional y la calidad del servicio prestado.",
     "fecha": "2026-11-26",
     "acciones": []
    }
   ],
   "REPORTA_A": "Natalia Marin Cano",
   "COMPLETO": true
  },
  {
   "CC": "9868268",
   "NOMBRE": "Jorge Adrián Marín",
   "CARGO": "PROFESIONAL DE GESTIÓN HUMANA",
   "AREA": "Gestión Humana",
   "JEFE": "Yeison Aristizabal Ospina",
   "COMP_AUTO": 3.91,
   "COMP_JEFE": 3.81,
   "COMP_COLAB": null,
   "PESOS_ROL": {
    "auto": 40.0,
    "jefe": 60.0
   },
   "COMP_ESCALA": 3.85,
   "PUNTAJE_DESEMPENO": 100.0,
   "PUNTAJE_POTENCIAL": 96.2,
   "NOTA_FINAL": 98.5,
   "FUENTE_INDICADORES": "reporte",
   "INDICADORES": [
    {
     "grupo": "Indicadores del cargo · Profesional De Gestión Humana",
     "objetivo": "Cumplimiento del proceso de selección de personal",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Gestión Humana",
     "objetivo": "Cumplimiento del programa de inducción y entrenamiento",
     "calificacion": 100.0,
     "pct": 100.0
    },
    {
     "grupo": "Indicadores del cargo · Profesional De Gestión Humana",
     "objetivo": "Cumplir con el indicador de formación de capacitaciones (40)",
     "calificacion": 100.0,
     "pct": 100.0
    }
   ],
   "COMPETENCIAS": [
    {
     "nombre": "Comunicación efectiva",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Integridad",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Relaciones interpersonales",
     "grupo": "Competencias Especificas",
     "puntaje": 4.0
    },
    {
     "nombre": "Trabajo colaborativo",
     "grupo": "Competencias Organizacionales",
     "puntaje": 4.0
    },
    {
     "nombre": "Orientación al servicio",
     "grupo": "Competencias Organizacionales",
     "puntaje": 3.9
    },
    {
     "nombre": "Dominio de estrés",
     "grupo": "Competencias Especificas",
     "puntaje": 3.7
    },
    {
     "nombre": "Dinamismo",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    },
    {
     "nombre": "Iniciativa",
     "grupo": "Competencias Especificas",
     "puntaje": 3.6
    }
   ],
   "FOTO": "",
   "FEEDBACK": [],
   "REPORTA_A": "Yeison Aristizabal Ospina",
   "COMPLETO": true
  }
 ]
};
