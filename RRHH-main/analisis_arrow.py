"""Informe_ARROW_Evaluacion_Desempeno_2026.docx → analisis_data.js (clave "arrow").
El Word se escribió antes de corregir a Holman Orjuela (registrado como su propio jefe): se actualizan las
cifras afectadas para que coincidan con el informe (decisión del cliente, 15-12-2026)."""
import json, re, sys
import docx
from docx.oxml.ns import qn
SRC, DATA = sys.argv[1], sys.argv[2]
doc = docx.Document(SRC)
CORR = [
    # cuadro "Cinco mensajes" y textos generales
    ("arroja una nota final de 82,2%: 86,2% en objetivos y 78,1% en competencias", "arroja una nota final de 81,9%: 85,8% en objetivos y 78,0% en competencias"),
    ("(29% Estrella, 32% Pilar y 39% Core)", "(29% Estrella, 29% Pilar y 41% Core)"),
    ("relación de 0,81", "relación de 0,87"), ("Relación de 0,81", "Relación de 0,87"),
    ("que concentra 10 de las 16 personas en Core", "que concentra 11 de las 17 personas en Core"),
    ("(rango de 66,3% a 95,6%)", "(rango de 66,0% a 95,7%)"),
    ("mientras 4 están por debajo de 70%", "mientras 5 están por debajo de 70%"),
    ("HSEQ queda en 72,2%, 13,6 puntos por debajo", "HSEQ queda en 71,1%, 14,8 puntos por debajo"),
    ("(entre 78,1% y 80,7%)", "(entre 77,9% y 80,5%)"),
    ("visión del negocio está en 78,8%", "visión del negocio está en 78,5%"),
    ("(91,6% frente a 80,9% del resto", "(91,7% frente a 80,5% del resto"),
    ("Gerencia 91,6% frente a 80,9% del resto", "Gerencia 91,7% frente a 80,5% del resto"),
    ("los profesionales de HSEQ 70,1%", "los profesionales de HSEQ 67,1%"),
    ("(78% de promedio). Seis de las trece personas Pilar", "(79% de promedio). Seis de las doce personas Pilar"),
    ("(promedio de 76,2% en objetivos y 69,3% en competencias). Doce de las dieciséis personas Core",
     "(promedio de 76,1% en objetivos y 68,6% en competencias). Trece de las diecisiete personas Core"),
    ("Nota final entre 66,3% y 95,6%", "Nota final entre 66,0% y 95,7%"),
    ("(12 de las 16 personas Core)", "(13 de las 17 personas Core)"),
    ("25 personas en talento clave (61%), 13 en Pilar", "24 personas en talento clave (59%), 12 en Pilar"),
    ("diferencia de 13,6 puntos", "diferencia de 14,8 puntos"),
    ("Convertir a 13 Pilar en Estrella y mejorar a los 16 Core", "Convertir a 12 Pilar en Estrella y mejorar a los 17 Core"),
    ("talento clave (25 personas)", "talento clave (24 personas)"),
    ("Con 82,2% de nota final", "Con 81,9% de nota final"),
    ("llevar a los 13 Pilar", "llevar a los 12 Pilar"),
    # genéricos al final (después de los específicos de arriba)
    ("69,3%", "69,1%"), ("(91,6%)", "(91,7%)"),
]
usadas = set()


def L(t):
    t = re.sub(r"\s+", " ", t).strip()
    for a_, b_ in CORR:
        if a_ in t:
            t = t.replace(a_, b_); usadas.add(a_)
    return t
secciones, cur, plazo, intro = [], None, None, []

def vineta(t):
    # 1) título corto terminado en punto ("Pilar: cumplir bien, crecer en conducta. Cumplen…"), salvo en Conclusiones
    m = None
    if not (cur and cur["titulo"] == "Conclusiones"):
        m = re.match(r"^([^.]{3,60})\.\s+(.+)$", t)
        if m and len(m.group(1).split()) > 7: m = None
    # 2) título corto con dos puntos ("Los resultados diferencian: van de…")
    if not m:
        m = re.match(r"^([^:]{3,40}):\s*(.+)$", t)
        if m and len(m.group(1).split()) > 4: m = None
    return {"tipo": "vineta", "lead": m.group(1), "texto": m.group(2)} if m else {"tipo": "vineta", "lead": None, "texto": t}

for el in doc.element.body.iterchildren():
    if el.tag == qn("w:p"):
        p = docx.text.paragraph.Paragraph(el, doc); t = L(p.text); st = p.style.name
        if not t: continue
        if cur is None and st == "Normal":      # título y subtítulo de portada: ya los pone el PDF
            continue
        if st == "Heading 1":
            cur = {"titulo": t, "bloques": []}; secciones.append(cur); plazo = None
        elif st == "Heading 2":
            m = re.match(r"^(Corto|Mediano|Largo) plazo\s*\(([^)]+)\)", t)
            plazo = (f"{m.group(1)} plazo", m.group(2)) if m else None
            cur["bloques"].append({"tipo": "sub", "texto": t})
        elif st == "List Bullet":
            m_ = re.match(r"^(.*\.)([A-ZÁÉÍÓÚ][^.]{10,60})$", t)
            if m_:                               # el Word pegó un subtítulo a la viñeta
                cur["bloques"].append(vineta(m_.group(1))); cur["bloques"].append({"tipo": "sub", "texto": m_.group(2)})
            else:
                cur["bloques"].append(vineta(t))
        elif len(t) < 45 and not t.endswith((".", ":")):
            cur["bloques"].append({"tipo": "sub", "texto": t})
        else:
            cur["bloques"].append({"tipo": "p", "texto": t})
    elif el.tag == qn("w:tbl"):
        tb = docx.table.Table(el, doc)
        if len(tb.columns) == 1:                 # recuadro "Lo que debe saber en una página"
            ps = [L(x.text) for x in tb.rows[0].cells[0].paragraphs if L(x.text)]
            secciones.append({"titulo": ps[0], "bloques": [vineta(re.sub(r"^[•\-]\s*", "", x)) for x in ps[1:]]})
            continue
        filas = [[L(c.text) for c in r.cells] for r in tb.rows]
        if len(tb.columns) == 2:
            cur["bloques"].append({"tipo": "tabla", "encabezado": filas[0], "filas": filas[1:]})
            continue
        enc = filas[0]                           # Acción | Por qué | Responsable | Resultado esperado
        for f in filas[1:]:
            m = re.match(r"^(\d+)\.\s*(.+)$", f[0])
            cur["bloques"].append({"tipo": "accion", "plazo": plazo[0], "tiempo": plazo[1],
                                   "titulo": f"Acción {m.group(1)}" if m else "Acción",
                                   "accion": m.group(2) if m else f[0], "evidencia": "",
                                   "campos": [[enc[0], m.group(2) if m else f[0]]] + [[enc[i], f[i]] for i in range(1, len(f))]})

secciones = [sc for sc in secciones if sc["bloques"]]   # "Análisis de resultados" y "Lo esencial…" son solo títulos
edo = {"titulo": "Informe de evaluación de desempeño 2026 · ARROW Exploration", "intro": intro, "secciones": secciones}
s = open(DATA).read()
head, body = s.split("window.ANALISIS_CLIENTES = ", 1)
data = json.loads(body.rstrip().rstrip(";")); data["arrow"] = edo
open(DATA, "w").write(head + "window.ANALISIS_CLIENTES = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
for sc in secciones: print(sc["titulo"], "→", [b["tipo"] for b in sc["bloques"]])
print("correcciones aplicadas:", len(usadas), "de", len(CORR), [a for a, _ in CORR if a not in usadas])
