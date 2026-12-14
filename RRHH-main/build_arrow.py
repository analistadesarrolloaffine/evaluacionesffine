"""Calcula los datos de ARROW EXPLORATION y genera frontend/arrow_data.js.

Reglas (cliente, 14-12-2026):
- Competencias (organizacionales y de liderazgo), escala 1 a 4 (en % = nota / 4 × 100).
  Pesos: Auto 30 · Jefe 70; con colaboradores: Auto 20 · Jefe 50 · Colaborador 30. Si falta un rol, su peso
  se reparte entre los que sí calificaron.
- Objetivos (estratégicos, tácticos u operacionales): calificación del jefe de 0 a 100 (tope 100), promedio simple.
- Nota final = 50% objetivos + 50% competencias.
- 9-Box como EDO: Desempeño = Objetivos · Potencial = Competencias, cortes 16 / 84.
- Área: BBDD_COLABORADORES (columna Área), por identificación y, si no, por nombre.
"""
import json, re, unicodedata, warnings
from decimal import Decimal, ROUND_HALF_UP
import pandas as pd

warnings.filterwarnings("ignore")
SRC = "/home/claude/arrow/"
OUT = "/home/claude/build/RRHH-main/frontend/arrow_data.js"


def norm(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().upper()
    return " ".join(re.sub(r"[^A-Z ]", " ", s).split())


def tc(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip().title()
    for w in [" De ", " Del ", " La ", " Los ", " Y ", " E "]:
        s = s.replace(w, w.lower())
    return s


# redondeo "de calculadora" (0,05 sube), igual que ROUND de Oracle y de Excel
r1 = lambda v: float(Decimal(repr(float(v))).quantize(Decimal("0.1"), ROUND_HALF_UP))
limpio = lambda t: re.sub(r"\s+", " ", str(t or "")).strip()
idn = lambda x: str(x).replace(".0", "").strip() if pd.notna(x) else None

d = pd.read_excel(SRC + "evaluacion.xlsx", dtype=str)
d["cal"] = pd.to_numeric(d.CALIFICACION, errors="coerce")
for c in ["EVALUADO", "EVALUADOR", "COMPETENCIA", "NOMBRE_COMPETENCIA"]:
    d[c] = d[c].map(limpio)
d["R"] = d.ROL.str.strip().str.upper().map({"AUTOEVALUACION": "auto", "JEFE": "jefe", "COLABORADOR": "colab"})
assert d.R.notna().all()
# Si la persona aparece calificándose a sí misma con otro rol (p. ej. Holman Orjuela registrado como su
# propio JEFE), esas respuestas son su autoevaluación.
d.loc[d.EVALUADOR == d.EVALUADO, "R"] = "auto"
ES_COMP = d.COMPETENCIA.isin(["ORGANIZACIONAL", "LIDERAZGO"])
GRUPO = {"ORGANIZACIONAL": "Competencias organizacionales", "LIDERAZGO": "Competencias de liderazgo"}

# ── Áreas ──
mz = pd.read_excel(SRC + "matriz.xlsx", dtype=str)
mz = mz[mz["Identificación"].notna()]
mz["ced"] = mz["Identificación"].map(idn)
AREA_NOM = {"HSEQ": "HSEQ", "CORPORATIVO": "Corporativo"}
mz["area"] = mz["Área"].map(lambda a: AREA_NOM.get(limpio(a).upper(), tc(a).replace("Produccion", "Producción")
                                                     .replace("Gestion", "Gestión").replace("Geologia", "Geología").replace("Administracion", "Administración")))
mz["nn"] = (mz.Nombre.fillna("") + " " + mz.Apellidos.fillna("")).map(norm)
AREA_CC = dict(zip(mz.ced, mz.area))
origen = {"cedula": 0, "nombre": [], "sin_area": []}


def area_real(cc, nombre):
    if cc in AREA_CC:
        origen["cedula"] += 1; return AREA_CC[cc]
    t = set(norm(nombre).split())
    cand = [r for r in mz.itertuples() if len(t & set(r.nn.split())) >= 3]
    if len(cand) == 1:
        origen["nombre"].append(tc(nombre)); return cand[0].area
    origen["sin_area"].append(tc(nombre)); return "Sin área en la base"


def pesos_para(roles):
    base = {"auto": 20, "jefe": 50, "colab": 30} if "colab" in roles else {"auto": 30, "jefe": 70}
    w = {r: base.get(r, 0) for r in roles}
    t = sum(w.values()) or 1
    return {r: v / t for r, v in w.items()}


def mezcla(g):
    pr = {r: s.mean() for r, s in ((r, g[g.R == r].cal.dropna()) for r in ["auto", "jefe", "colab"]) if len(s)}
    if not pr:
        return None, {}, {}
    w = pesos_para(pr)
    return sum(pr[r] * w[r] for r in pr), pr, w


SIMBOLICO = {"247607"}   # James Anthony Stuart, Country Manager

emps = []
for cc, g in d.groupby("EVALUADO"):
    gc = g[ES_COMP.loc[g.index]]
    comp, prom, w = mezcla(gc)
    comps = []
    for (grp, nc), gg in gc.groupby(["COMPETENCIA", "NOMBRE_COMPETENCIA"]):
        v, _, _ = mezcla(gg)
        if v is not None:
            comps.append({"nombre": nc, "grupo": GRUPO[grp], "puntaje": round(v, 2)})
    go = g[(g.COMPETENCIA == "OBJETIVOS") & (g.R == "jefe")]
    # si hay más de un jefe, se promedian sus calificaciones de cada objetivo
    go = go.assign(cal=go.cal.clip(upper=100)).groupby(["NOMBRE_COMPETENCIA", "COMPORTAMIENTO_DESC"], sort=False).cal.mean().reset_index()
    inds = [{"grupo": "Objetivos " + r.NOMBRE_COMPETENCIA.lower(), "objetivo": limpio(r.COMPORTAMIENTO_DESC),
             "calificacion": None if pd.isna(r.cal) else round(float(r.cal), 2),
             "pct": None if pd.isna(r.cal) else round(float(r.cal), 1)}
            for r in go.itertuples()]
    vals = [i["pct"] for i in inds if i["pct"] is not None]
    # Country Manager: nadie lo evalúa (solo autoevaluación) → evaluación completa con 100 simbólico en
    # objetivos para ubicarlo en el 9-Box (decisión del cliente, 14-12-2026).
    if not vals and cc in SIMBOLICO:
        inds = [{"grupo": "Sin evaluador de objetivos · 100 simbólico para el 9-Box",
                 "objetivo": "Cargo sin jefe que califique objetivos (valor simbólico)", "calificacion": 100.0, "pct": 100.0}]
        vals = [100.0]
    ip = r1(sum(vals) / len(vals)) if vals else None
    cp = None if comp is None else r1(comp / 4 * 100)
    r0 = g.iloc[0]
    e = dict(CC=cc, NOMBRE=tc(r0.NOMBRE_EVALUADO), CARGO=limpio(r0.CARGO_EVALUADO).upper(),
             AREA=area_real(cc, r0.NOMBRE_EVALUADO),
             JEFE=", ".join(sorted(tc(x) for x in g[g.R == "jefe"].NOMBRE_EVALUADOR.dropna().unique())),
             COMP_AUTO=None if "auto" not in prom else round(prom["auto"], 2),
             COMP_JEFE=None if "jefe" not in prom else round(prom["jefe"], 2),
             COMP_COLAB=None if "colab" not in prom else round(prom["colab"], 2), ROL3="Colaborador",
             PESOS_ROL={r: round(v * 100, 1) for r, v in w.items()},
             COMP_ESCALA=None if comp is None else round(comp, 2),
             PUNTAJE_DESEMPENO=ip, PUNTAJE_POTENCIAL=cp,
             NOTA_FINAL=None if ip is None or cp is None else r1(ip * .5 + cp * .5),
             FUENTE_INDICADORES=("simbolico" if cc in SIMBOLICO else "reporte") if vals else None,
             INDICADORES=inds, COMPETENCIAS=sorted(comps, key=lambda c: -c["puntaje"]), FOTO="", FEEDBACK=[])
    e["REPORTA_A"] = e["JEFE"]
    e["COMPLETO"] = ip is not None and cp is not None
    emps.append(e)

# ── Retroalimentación y plan de acción ──
f = pd.read_excel(SRC + "feedback.xlsx", sheet_name=0, dtype=str)
a = pd.read_excel(SRC + "actions.xlsx", sheet_name=0, dtype=str)
clean = lambda t: re.sub(r"\r\n?", "\n", str(t)).strip() if pd.notna(t) and str(t).strip() else None
names = dict(zip(d.EVALUADOR, d.NOMBRE_EVALUADOR.map(tc))); names.update(dict(zip(d.EVALUADO, d.NOMBRE_EVALUADO.map(tc))))
rol = {(r.EVALUADO, r.EVALUADOR): r.R for r in d[["EVALUADO", "EVALUADOR", "R"]].drop_duplicates().itertuples()}
FB = {}
for r in f.sort_values("CREATE_ON").itertuples():
    acc = [dict(competencia=(x.ATT3 or "").strip() if pd.notna(x.ATT3) else "", objetivo=clean(x.ATT1),
                accion=clean(x.ACTIONS), fecha=x.DATES) for x in a[a.ID_FEEDBACK == r.ID_FEEDBACK].sort_values("DATES").itertuples()]
    if not clean(r.FEEDBACK) and not clean(r.ASPECTS) and not acc:
        continue
    FB.setdefault(idn(r.ID_EMP), []).append(dict(
        evaluador=names.get(idn(r.ID_EMP_FEEDBACKER), "No especificado"), cc_evaluador=idn(r.ID_EMP_FEEDBACKER),
        rol={"jefe": "Jefe", "auto": "Autoevaluación", "colab": "Colaborador"}.get(rol.get((idn(r.ID_EMP), idn(r.ID_EMP_FEEDBACKER))), ""),
        aspectos=clean(r.FEEDBACK), recomendaciones=clean(r.ASPECTS), fecha=str(r.CREATE_ON)[:10], acciones=acc))
for e in emps:
    e["FEEDBACK"] = FB.get(e["CC"], [])

ORG = sorted(d[d.COMPETENCIA == "ORGANIZACIONAL"].NOMBRE_COMPETENCIA.unique())
data = {
    "empresa": "ARROW EXPLORATION", "medicion": "Evaluación de Desempeño 2026",
    "fuente": "evaluacion_arrow.xlsx · BBDD_COLABORADORES_EV._COMPETENCIAS · aroowfeedback · actionsfeedbackarrow",
    "reglas": {
        "comp_escala_max": 4, "dashboard_pct": True,
        "eje_x": {"nombre": "Objetivos", "corto": "Obj.", "campo_escala": None, "escala": None,
                  "falta": "sin calificación de objetivos"},
        "eje_y": {"nombre": "Competencias", "corto": "Comp.", "campo_escala": "COMP_ESCALA", "escala": 4,
                  "falta": "sin calificación de competencias"},
        "nota_texto": "50% obj. + 50% comp.", "nota_campo_escala": None,
        "grupos_competencias": [{"nombre": "Competencias organizacionales", "items": ORG},
                                {"nombre": "Competencias de liderazgo", "resto": True}],
        "roles": ["auto", "jefe", "colab"],
    },
    "empleados": emps,
}
open(OUT, "w").write("""/**
 * Datos de evaluación ARROW EXPLORATION — generado por build_arrow.py
 * Competencias 1 a 4 (Auto 30 · Jefe 70; con colaboradores Auto 20 · Jefe 50 · Colab 30).
 * Objetivos (eje X): calificación del jefe 0 a 100. NOTA_FINAL = 50% objetivos + 50% competencias.
 */
window.EVAL_ARROW = """ + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")

E = pd.DataFrame(emps)
print("personas", len(E), "| completos", int(E.COMPLETO.sum()))
print("área por cédula", origen["cedula"], "| por nombre", origen["nombre"], "| sin área", origen["sin_area"])
print(E.AREA.value_counts().to_dict())
print(E.PESOS_ROL.astype(str).value_counts().to_dict())
print(E[["PUNTAJE_DESEMPENO", "PUNTAJE_POTENCIAL", "NOTA_FINAL"]].describe().round(1).to_string())
print("incompletos:", E[~E.COMPLETO][["NOMBRE", "CARGO", "PUNTAJE_DESEMPENO", "PUNTAJE_POTENCIAL", "PESOS_ROL"]].values.tolist())
print("feedback: personas", sum(1 for e in emps if e["FEEDBACK"]), "| acciones", sum(len(x["acciones"]) for v in FB.values() for x in v),
      "| sin persona", [k for k in FB if k not in set(E.CC)])
q = lambda v: 2 if v > 84 else 1 if v > 16 else 0
N = [["En Riesgo", "Bajo Desempeño", "Experto"], ["Dilema", "Core", "Pilar"], ["Enigma", "Potencial Alto", "Estrella"]]
print(pd.Series([N[q(e["PUNTAJE_POTENCIAL"])][q(e["PUNTAJE_DESEMPENO"])] for e in emps if e["COMPLETO"]]).value_counts().to_dict())
