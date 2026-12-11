"""Calcula los datos de la CÁMARA DE COMERCIO DE PEREIRA y genera frontend/ccp_data.js.

Reglas (definidas por el cliente, 10-12-2026):
- Competencias (organizacionales y específicas): escala 1 a 4 (en % = nota / 4 × 100). Jefe 60% · Auto 40%.
- Indicadores: calificación del jefe de 0 a 100 (tope 100). Promedio simple de los indicadores del cargo.
- Nota final = 60% indicadores + 40% competencias (cambiado de 30/70 el 10-12-2026).
- 9-Box como EDO: Desempeño = Indicadores · Potencial = Competencias, cortes 16 / 84.
- Área: matriz de usuarios (hoja USUARIOS, columna J), cruzada por cédula y, si no, por nombre.
"""
import json, re, unicodedata, warnings
import pandas as pd

warnings.filterwarnings("ignore")
SRC = "/home/claude/ccp/"
OUT = "/home/claude/build/RRHH-main/frontend/ccp_data.js"


def tokens(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().lower()
    return set(re.sub(r"[^a-z ]", " ", s).split())


def tc(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip().title()
    for w in [" De ", " Del ", " La ", " Los ", " Y ", " E "]:
        s = s.replace(w, w.lower())
    return s


limpio = lambda t: re.sub(r"\s+", " ", str(t or "")).strip()

d = pd.read_excel(SRC + "indiccp.xlsx", sheet_name=0, dtype=str)
d["cal"] = pd.to_numeric(d.CALIFICACION, errors="coerce")
for c in ["EVALUADO", "EVALUADOR", "CARGO_EVALUADO", "COMPETENCIA", "NOMBRE_COMPETENCIA"]:
    d[c] = d[c].map(limpio)
d["R"] = d.ROL.str.upper().str.replace("Ó", "O").map({"AUTOEVALUACION": "AUTO", "JEFE": "JEFE"})
assert d.R.notna().all(), d.ROL.unique()
ES_COMP = d.COMPETENCIA.isin(["Competencias Organizacionales", "Competencias Especificas"])

# ── Matriz de usuarios: área real ──
mz = pd.read_excel(SRC + "matriz.xlsx", sheet_name="USUARIOS", header=1, dtype=str)
mz = mz[mz["CÉDULA"].notna()]
mz["ced"] = mz["CÉDULA"].str.strip().str.replace(".0", "", regex=False)
mz["area"] = mz["ÁREA O DEPARTAMENTO "].map(limpio)
# misma área escrita en mayúsculas y minúsculas ("JURÍDICA DE REGISTROS" / "Jurídica de Registros"): se unifica
_forma = {}
for a_ in mz.area:
    if a_ and (a_.lower() not in _forma or _forma[a_.lower()].isupper()):
        _forma[a_.lower()] = a_
mz["area"] = mz.area.map(lambda a_: _forma.get(str(a_).lower(), a_))
mz["tok"] = (mz.NOMBRES.fillna("") + " " + mz.APELLIDOS.fillna("")).map(tokens)
AREA_CC = dict(zip(mz.ced, mz.area))
origen = {"cedula": 0, "nombre": [], "sin_area": []}


def area_real(cc, nombre):
    if cc in AREA_CC:
        origen["cedula"] += 1
        return AREA_CC[cc]
    t = tokens(nombre)
    cand = [r for r in mz.itertuples() if len(t & r.tok) >= 3 or (len(t) >= 2 and t <= r.tok)]
    if len(cand) == 1:
        origen["nombre"].append(nombre)
        return cand[0].area
    origen["sin_area"].append(nombre)
    return "Sin área en la matriz"


def role_w(a, j):
    return {"AUTO": .4, "JEFE": .6} if a and j else {"AUTO": 1.0} if a else {"JEFE": 1.0} if j else {}


# ── Indicadores enviados aparte (10-12-2026) para quienes el reporte no trae ──
#  · Presidente: un solo indicador, 100%.
#  · Auxiliares de servicios generales: el cargo no tiene indicadores → 100 simbólico para ubicarlos en el 9-Box.
#  · Gloria Patricia Duque: Indicadores_Gloria_Patricia_Duque_2.xlsx (columna "Nota del evaluador", 1 = 100%).
gl = pd.read_excel(SRC + "gloria.xlsx", header=2)
gl = gl[gl.Indicador.notna()]
EXTRA = {"PRESIDENTE EJECUTIVO": ("Indicadores del cargo · Presidente Ejecutivo",
                                  [("Porcentaje de cumplimiento integral del Plan Anual de Trabajo (PAT)", 100.0)]),
         "AUXILIAR DE SERVICIOS GENERALES": ("Sin indicadores en el cargo · 100 simbólico para el 9-Box",
                                             [("El cargo no tiene indicadores definidos (valor simbólico)", 100.0)]),
         "Gloria Patricia Duque": ("Indicadores del cargo · Técnico en Digitación",
                                   [(limpio(r.Indicador.split("\n")[0]) + f" (meta {float(r._7):.0%})",
                                     float(r._9) * 100) for r in gl.itertuples()])}
extra_usado = []

emps = []
for cc, g in d.groupby("EVALUADO"):
    gc = g[ES_COMP.loc[g.index]]
    prom = {r: gc[gc.R == r].cal.dropna() for r in ["AUTO", "JEFE"]}
    prom = {r: (s.mean() if len(s) else None) for r, s in prom.items()}
    w = role_w(prom["AUTO"] is not None, prom["JEFE"] is not None)
    comp = sum(prom[r] * x for r, x in w.items()) if w else None

    comps = []
    for nc, gg in gc.groupby("NOMBRE_COMPETENCIA"):
        pr = {r: gg[gg.R == r].cal.dropna().mean() for r in ["AUTO", "JEFE"]}
        pr = {r: v for r, v in pr.items() if not pd.isna(v)}
        if pr:
            ww = role_w("AUTO" in pr, "JEFE" in pr)
            comps.append({"nombre": nc, "grupo": gg.COMPETENCIA.iloc[0],
                          "puntaje": round(sum(pr[r] * x for r, x in ww.items()), 2)})

    gi = g[(g.COMPETENCIA == "Indicadores") & (g.R == "JEFE")]
    inds = [{"grupo": "Indicadores del cargo · " + r.NOMBRE_COMPETENCIA.title(), "objetivo": limpio(r.COMPORTAMIENTO_DESC),
             "calificacion": None if pd.isna(r.cal) else float(r.cal),
             "pct": None if pd.isna(r.cal) else round(min(float(r.cal), 100.0), 1)}
            for r in gi.drop_duplicates("COMPORTAMIENTO_DESC").itertuples()]
    vals = [i["pct"] for i in inds if i["pct"] is not None]
    r0_ = g.iloc[0]
    clave = next((k for k in (tc(r0_.NOMBRE_EVALUADO), r0_.CARGO_EVALUADO.upper()) if k in EXTRA), None)
    if not vals and clave:
        grupo_, its = EXTRA[clave]
        inds = [{"grupo": grupo_, "objetivo": a_, "calificacion": v_, "pct": round(min(v_, 100.0), 1)} for a_, v_ in its]
        vals = [i["pct"] for i in inds]
        extra_usado.append((tc(r0_.NOMBRE_EVALUADO), clave, vals))
    ip = round(sum(vals) / len(vals), 1) if vals else None
    cp = None if comp is None else round(comp / 4 * 100, 1)
    r0 = g.iloc[0]
    e = dict(CC=cc, NOMBRE=tc(r0.NOMBRE_EVALUADO), CARGO=r0.CARGO_EVALUADO.upper(),
             AREA=area_real(cc, r0.NOMBRE_EVALUADO),
             JEFE=", ".join(sorted(tc(x) for x in g[g.R == "JEFE"].NOMBRE_EVALUADOR.dropna().unique())),
             COMP_AUTO=None if prom["AUTO"] is None else round(prom["AUTO"], 2),
             COMP_JEFE=None if prom["JEFE"] is None else round(prom["JEFE"], 2),
             COMP_COLAB=None,
             PESOS_ROL={{"AUTO": "auto", "JEFE": "jefe"}[k]: round(v * 100, 1) for k, v in w.items()},
             COMP_ESCALA=None if comp is None else round(comp, 2),
             PUNTAJE_DESEMPENO=ip, PUNTAJE_POTENCIAL=cp,
             NOTA_FINAL=None if ip is None or cp is None else round(ip * .6 + cp * .4, 1),
             FUENTE_INDICADORES=(("simbolico" if clave == "AUXILIAR DE SERVICIOS GENERALES" else "enviado") if clave and not gi.cal.notna().any() else "reporte") if vals else None,
             INDICADORES=inds, COMPETENCIAS=sorted(comps, key=lambda c: -c["puntaje"]), FOTO="", FEEDBACK=[])
    e["REPORTA_A"] = e["JEFE"]
    e["COMPLETO"] = ip is not None and cp is not None
    emps.append(e)

# ── Retroalimentación (feedbackcpp.xlsx, 11-12-2026). Sin plan de acción por ahora. ──
f = pd.read_excel(SRC + "fb/feedback.xlsx", sheet_name=0, dtype=str)
idn = lambda x: str(x).replace(".0", "").strip() if pd.notna(x) else None
clean = lambda t: re.sub(r"\r\n?", "\n", str(t)).strip() if pd.notna(t) and str(t).strip() else None
names = dict(zip(d.EVALUADOR, d.NOMBRE_EVALUADOR.map(tc)))
names.update(dict(zip(d.EVALUADO, d.NOMBRE_EVALUADO.map(tc))))
rol = {(r.EVALUADO, r.EVALUADOR): r.R for r in d[["EVALUADO", "EVALUADOR", "R"]].drop_duplicates().itertuples()}
FB = {}
for r in f.sort_values("CREATE_ON").itertuples():
    if not clean(r.FEEDBACK) and not clean(r.ASPECTS):
        continue
    FB.setdefault(idn(r.ID_EMP), []).append(dict(
        evaluador=names.get(idn(r.ID_EMP_FEEDBACKER), "No especificado"), cc_evaluador=idn(r.ID_EMP_FEEDBACKER),
        rol={"JEFE": "Jefe", "AUTO": "Autoevaluación"}.get(rol.get((idn(r.ID_EMP), idn(r.ID_EMP_FEEDBACKER))), ""),
        aspectos=clean(r.FEEDBACK), recomendaciones=clean(r.ASPECTS), fecha=str(r.CREATE_ON)[:10], acciones=[]))
for e in emps:
    e["FEEDBACK"] = FB.get(e["CC"], [])
fb_sin_persona = [k for k in FB if k not in {e["CC"] for e in emps}]

ORG = sorted(d[d.COMPETENCIA == "Competencias Organizacionales"].NOMBRE_COMPETENCIA.unique())
edo = json.loads(open(OUT.replace("ccp_data", "edo_data")).read().split("window.EVAL_EDO = ", 1)[1].rstrip().rstrip(";"))["reglas"]
data = {
    "empresa": "CÁMARA DE COMERCIO DE PEREIRA", "medicion": "Evaluación de Desempeño 2026",
    "fuente": "indiccp.xlsx (EVALUACION DESEMPEÑO CCP) · MATRIZ_DE_RELACION_FINAL_CCP_2026.xlsx · feedbackcpp.xlsx",
    "reglas": {
        "comp_escala_max": 4,
        "dashboard_pct": True,
        "eje_x": {"nombre": "Indicadores", "corto": "Ind.", "campo_escala": None, "escala": None,
                  "falta": "sin calificación de indicadores"},
        "eje_y": {"nombre": "Competencias", "corto": "Comp.", "campo_escala": "COMP_ESCALA", "escala": 4,
                  "falta": "sin calificación de competencias"},
        "nota_texto": "60% ind. + 40% comp.", "nota_campo_escala": None,
        "grupos_competencias": [{"nombre": "Competencias organizacionales", "items": ORG},
                                {"nombre": "Competencias específicas", "resto": True}],
        "likert": edo["likert"], "roles": ["auto", "jefe"],
    },
    "empleados": emps,
}
open(OUT, "w").write("""/**
 * Datos de evaluación CÁMARA DE COMERCIO DE PEREIRA — generado por build_ccp.py
 * Competencias: escala 1 a 4 (en % = nota / 4 × 100). Jefe 60% · Auto 40%.
 * Indicadores (eje X): calificación del jefe de 0 a 100 (tope 100).
 * NOTA_FINAL = 60% indicadores + 40% competencias.
 * COMPLETO = false → falta indicadores o competencias; no se ubica en el 9box.
 */
window.EVAL_CCP = """ + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")

E = pd.DataFrame(emps)
print("personas", len(E), "| completos", int(E.COMPLETO.sum()), "| sin ind", int(E.PUNTAJE_DESEMPENO.isna().sum()),
      "| sin comp", int(E.PUNTAJE_POTENCIAL.isna().sum()))
print("área por cédula", origen["cedula"], "| por nombre", origen["nombre"], "| sin área", origen["sin_area"])
print(E.AREA.value_counts().to_dict())
print(E.PESOS_ROL.astype(str).value_counts().to_dict(), E[E.PESOS_ROL.map(len)==1][["NOMBRE","CARGO","PESOS_ROL"]].values.tolist())
print(E[["PUNTAJE_DESEMPENO", "PUNTAJE_POTENCIAL", "NOTA_FINAL"]].describe().round(1).to_string())
print("sin ind:", E[E.PUNTAJE_DESEMPENO.isna()][["NOMBRE", "CARGO"]].values.tolist())
print("sin comp:", E[E.PUNTAJE_POTENCIAL.isna()][["NOMBRE", "CARGO"]].values.tolist())
print("indicadores enviados aparte:", extra_usado)
print("feedback: filas", len(f), "| personas", sum(1 for e in emps if e["FEEDBACK"]), "| comentarios", sum(len(v) for v in FB.values()),
      "| sin persona", fb_sin_persona, "| roles", pd.Series([x["rol"] for v in FB.values() for x in v]).value_counts().to_dict())
