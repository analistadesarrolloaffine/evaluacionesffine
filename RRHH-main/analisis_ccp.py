"""Informe_Cliente_CCP_Desempeno_2026.docx → analisis_data.js (clave "ccp").
Corrige las cifras que dependen de la nota final: el Word usa 40% ind. + 60% comp. y el cliente confirmó
60% ind. + 40% comp. (11-12-2026). Completa la lista de competencias más bajas que el Word dejó vacía."""
import json, re, sys
import docx
from docx.oxml.ns import qn
SRC, DATA = sys.argv[1], sys.argv[2]
doc = docx.Document(SRC)
CORR = [
    ("CCP cumple en promedio el 94,7% de lo esperado", "CCP cumple en promedio el 95,2% de lo esperado"),
    ("concentran 7 de las 11 personas con nota inferior a 85%", "concentran 6 de las 9 personas con nota inferior a 85%"),
    ("Nota final: 60% competencias y 40% indicadores", "Nota final: 60% indicadores y 40% competencias"),
    ("el 63% de las personas tiene una nota de 95% o más", "el 69% de las personas tiene una nota de 95% o más"),
    ("solo el 8% (11 personas) está por debajo de 85%", "solo el 7% (9 personas) está por debajo de 85%"),
    ("y 7 de las 11 con nota inferior a 85% (22% frente a 4% en el resto)", "y 6 de las 9 con nota inferior a 85% (19% frente a 3% en el resto)"),
    ("y 10 con nota inferior a 85%", "y 9 con nota inferior a 85%"),
    ("cumple en promedio 94,7% de lo esperado", "cumple en promedio 95,2% de lo esperado"),
    ("Las de menor resultado, aunque todavía altas, son:", "Las de menor resultado, aunque todavía altas, son pensamiento estratégico (86,9%), análisis de problemas (87,1%) y enfoque a resultados (89,6%)."),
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
        enc = filas[0]                           # Acción | Por qué | Responsable | Resultado esperado
        for f in filas[1:]:
            m = re.match(r"^(\d+)\.\s*(.+)$", f[0])
            cur["bloques"].append({"tipo": "accion", "plazo": plazo[0], "tiempo": plazo[1],
                                   "titulo": f"Acción {m.group(1)}" if m else "Acción",
                                   "accion": m.group(2) if m else f[0], "evidencia": "",
                                   "campos": [[enc[0], m.group(2) if m else f[0]]] + [[enc[i], f[i]] for i in range(1, len(f))]})

secciones = [sc for sc in secciones if sc["bloques"]]   # "Informe de Resultados" es solo el título
edo = {"titulo": "Informe de resultados 2026 · Cámara de Comercio de Pereira", "intro": intro, "secciones": secciones}
s = open(DATA).read()
head, body = s.split("window.ANALISIS_CLIENTES = ", 1)
data = json.loads(body.rstrip().rstrip(";")); data["ccp"] = edo
open(DATA, "w").write(head + "window.ANALISIS_CLIENTES = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
for sc in secciones: print(sc["titulo"], "→", [b["tipo"] for b in sc["bloques"]])
print("correcciones aplicadas:", len(usadas), "de", len(CORR), [a for a, _ in CORR if a not in usadas])
