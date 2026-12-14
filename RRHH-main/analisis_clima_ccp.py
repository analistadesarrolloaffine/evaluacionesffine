"""Informe_Clima_Organizacional_CCP_2026_v2_1.docx → sección "Análisis" de frontend/clima-ccp/index.html.
Se vuelve a ejecutar sin duplicar: reemplaza lo que esté entre los marcadores ANALISIS-INICIO / ANALISIS-FIN."""
import html, re, sys
import docx
from docx.oxml.ns import qn

SRC, PAGE = sys.argv[1], sys.argv[2]
doc = docx.Document(SRC)
L = lambda t: re.sub(r"\s+", " ", t).strip()
E = html.escape
TITULOS = {"Lo que necesita atención", "Recomendaciones", "Conclusiones"}

out, lista = [], []


def cerrar_lista():
    global lista
    if lista:
        out.append('<ul class="an-list">' + "".join(lista) + "</ul>")
        lista = []


seccion_actual = [""]


def vineta(t):
    # "Información sobre los cambios. Es el tema…" → título corto en negrita (no en Conclusiones, que son frases)
    m = re.match(r"^([^.:]{3,70})\.\s+(.+)$", t)
    if m and seccion_actual[0] != "Conclusiones" and len(m.group(1).split()) <= 9:
        return f"<li><b>{E(m.group(1))}.</b> {E(m.group(2))}</li>"
    return f"<li>{E(t)}</li>"


body = list(doc.element.body.iterchildren())
for el in body:
    if el.tag == qn("w:p"):
        p = docx.text.paragraph.Paragraph(el, doc); t = L(p.text); st = p.style.name
        if not t:
            continue
        if t == "Análisis de resultados":
            continue                                    # ya es el título de la sección
        if st == "List Bullet":
            lista.append(vineta(t)); continue
        cerrar_lista()
        if t in TITULOS:
            seccion_actual[0] = t
            out.append(f'<h3 class="an-h">{E(t)}</h3>')
        elif st.startswith("Heading"):
            out.append(f'<h4 class="an-h2">{E(t)}</h4>')
        elif t.startswith("Equipo directivo"):
            out.append(f'<p class="an-saludo">{E(t)}</p>')
        else:
            out.append(f"<p>{E(t)}</p>")
            if t.startswith("Las personas de la Cámara tienen claro para qué trabajan"):
                # el Word deja esta lista vacía: se muestran las 5 afirmaciones con más acuerdo, desde los datos
                out.append('<ol class="rank an-top" id="anTop"></ol>')
    elif el.tag == qn("w:tbl"):
        cerrar_lista()
        tb = docx.table.Table(el, doc)
        if len(tb.columns) == 1:                        # recuadro "Cómo leer este informe"
            ps = [L(x.text) for x in tb.rows[0].cells[0].paragraphs if L(x.text)]
            out.append('<div class="an-box"><b>' + E(ps[0]) + '</b><ul>' +
                       "".join(f"<li>{E(re.sub(r'^[•·-]\s*', '', x))}</li>" for x in ps[1:]) + "</ul></div>")
        else:
            filas = [[L(c.text) for c in r.cells] for r in tb.rows]
            out.append('<div class="table-wrap"><table class="data an-acc"><thead><tr>' +
                       "".join(f"<th>{E(h)}</th>" for h in filas[0]) + "</tr></thead><tbody>" +
                       "".join("<tr>" + "".join((f"<td><b>{E(c)}</b></td>" if i == 0 else f"<td>{E(c)}</td>") for i, c in enumerate(f)) + "</tr>"
                               for f in filas[1:]) + "</tbody></table></div>")
cerrar_lista()

seccion = f'''<!-- ANALISIS-INICIO (generado por analisis_clima_ccp.py desde el Word del consultor) -->
<section class="section" id="analisis">
  <div class="section-title-bar">Análisis de resultados <small>Informe para el equipo directivo</small></div>
  <article class="an">
{chr(10).join("    " + x for x in out)}
  </article>
</section>
<!-- ANALISIS-FIN -->
'''
s = open(PAGE, encoding="utf-8").read()
if "ANALISIS-INICIO" in s:
    s = re.sub(r"<!-- ANALISIS-INICIO.*?ANALISIS-FIN -->\n", seccion, s, flags=re.S)
else:
    s = s.replace('<section class="section" id="comparativo">', seccion + '\n<section class="section" id="comparativo">', 1)
    s = s.replace('<li><a href="#comparativo">2025–2026</a></li>', '<li><a href="#analisis">Análisis</a></li>\n    <li><a href="#comparativo">2025–2026</a></li>', 1)
    s = s.replace('<script src="assets/js/app.js"></script>', '''<script src="assets/js/app.js"></script>
<script>
  /* Análisis: la lista de afirmaciones con más acuerdo sale de los mismos datos del ranking de ítems */
  (function () { const a = document.getElementById("anTop"), r = document.getElementById("rankTop");
    if (a && r) a.innerHTML = r.innerHTML; })();
</script>''', 1)
    s = s.replace("</style>", """  .an{max-width:980px;font-size:15.5px;line-height:1.65;}
  .an p{margin:0 0 14px;} .an .an-saludo{font-weight:600;color:var(--navy);margin-top:4px;}
  .an-h{font-family:var(--display);font-size:24px;color:var(--navy);margin:30px 0 10px;padding-top:6px;border-top:1px solid var(--line);}
  .an-h2{font-family:var(--display);font-size:19px;color:var(--steel);margin:22px 0 8px;}
  .an-list{margin:0 0 16px;padding-left:20px;} .an-list li{margin:0 0 9px;}
  .an-box{background:var(--mist);border-left:4px solid var(--amber);border-radius:8px;padding:14px 18px;margin:6px 0 20px;}
  .an-box ul{margin:8px 0 0;padding-left:18px;} .an-box li{margin:0 0 6px;}
  .an-top{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 18px 6px 38px;margin:0 0 16px;}
  .an-acc td{vertical-align:top;font-size:14px;} .an-acc td:first-child{min-width:190px;}
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .an-h, :root:not([data-theme="light"]) .an .an-saludo{color:var(--sky);} }
  :root[data-theme="dark"] .an-h, :root[data-theme="dark"] .an .an-saludo{color:var(--sky);}
</style>""", 1)
open(PAGE, "w", encoding="utf-8").write(s)
print("bloques:", len(out))
