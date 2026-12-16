"""Calcula los datos de PROSERVIS y AFFINE (un solo usuario, dos empresas) y genera frontend/pt_data.js.

Reglas (cliente, 11-12-2026):
- Sin indicadores. Competencias (6) y Valores (5), escala 1 a 4 (en % = nota / 4 × 100).
- 9-Box: Desempeño = Competencias · Potencial = Valores, cortes 16 / 84.
- Nota final = 70% competencias + 30% valores.
- Pesos por rol de cada persona según los árboles de evaluación (columna %): en 180° autoevaluación 20 y
  evaluador (jefe) 80; en 360° autoevaluación 30, evaluador 50 y equipo 20 (con las variaciones del árbol).
  Si un rol no tiene calificaciones, su peso se reparte proporcionalmente entre los que sí tienen.
- Incompleto (fuera del 9-Box) si falta la autoevaluación, la evaluación del jefe o, cuando el árbol lo
  pide, la del equipo, en Competencias o en Valores.
- Empresa y área: del árbol de cada empresa, cruzando por cédula y, si la plataforma trae el número de
  contrato en lugar de la cédula, por nombre. El documento que se muestra (CC) es siempre la cédula del árbol.
"""
import json, re, unicodedata, warnings
import pandas as pd

warnings.filterwarnings("ignore")
SRC = "/home/claude/pt/"
OUT = "/home/claude/build/RRHH-main/frontend/pt_data.js"


def norm(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().upper()
    return " ".join(re.sub(r"[^A-Z ]", " ", s).split())


def tc(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip().title()
    for w in [" De ", " Del ", " La ", " Los ", " Y ", " E "]:
        s = s.replace(w, w.lower())
    return s


limpio = lambda t: re.sub(r"\s+", " ", str(t or "")).strip()
ROLMAP = {"AUTOEVALUACION": "auto", "AUTOEVALUADOR": "auto", "EVALUADOR": "jefe", "EQUIPO": "colab"}

# ── Árboles ──
cols = ["ced", "nombre", "cargo", "area", "ced_ev", "nom_ev", "nivel", "rol", "pct"]
arb = []
# Árboles: versión 2 (16-12-2026, traen la cédula real de cada persona) y, para quien no esté en ella,
# la versión anterior (PT 4 / AFFINE 2 del 11-12-2026), que tiene a más personas de Proservis.
for ver, emp, f in [(2, "PROSERVIS", "v2/arbol_pt.xlsx"), (2, "AFFINE", "v2/arbol_affine.xlsx"),
                    (1, "PROSERVIS", "arbol_pt.xlsx"), (1, "AFFINE", "arbol_affine.xlsx")]:
    for sh in ["EVALUACION 180", "EVALUACION 360"]:
        x = pd.read_excel(SRC + f, sheet_name=sh, header=None, dtype=str)
        if x.shape[1] == 10:            # la hoja 360 de Proservis trae además el correo
            x = x.drop(columns=[2])
        x.columns = cols
        x = x[x.ced.str.match(r"^\d", na=False)].copy()   # la 1.ª fila de datos de PT quedó en el encabezado
        x["emp"], x["tipo"], x["ver"] = emp, sh[-3:], ver
        arb.append(x)
arb = pd.concat(arb, ignore_index=True)
arb["ced"] = arb.ced.str.replace(".0", "", regex=False).str.strip()
# cada persona con las filas de la versión más nueva donde aparece
arb = arb[arb.ver == arb.groupby("ced").ver.transform("max")]
arb["r"] = arb.rol.str.strip().str.upper().map(ROLMAP)
arb["pct"] = pd.to_numeric(arb.pct, errors="coerce")
arb["nn"] = arb.nombre.map(norm)
assert arb.r.notna().all(), arb.rol.unique()


def area_limpia(a):
    a = limpio(a).upper()
    a = re.sub(r"\s*[\[_]?\s*DP\d+\s*\]?\s*", " ", a).strip(" _[]")
    a = a.replace("INOVACION", "INNOVACION")
    fix = {"DIR. OPERACION": "Dirección de Operación", "DIR. ADMTVA Y FINANCIERA": "Dirección Administrativa y Financiera",
           "TIC´S": "TIC", "COMPRAS": "Compras"}
    return fix.get(a, tc(a).replace(" Al ", " al ").replace(" En ", " en ").replace(" El ", " el ").replace("Innovacion", "Innovación").replace("Seleccion", "Selección").replace("Contratacion", "Contratación")
                   .replace("Nomina", "Nómina").replace("Juridico", "Jurídico").replace("Tesoreria", "Tesorería")
                   .replace("Gestion", "Gestión").replace("Comercial", "Comercial"))


PERS = {}
for ced, g in arb.groupby("ced"):
    w = g.groupby("r").pct.sum().to_dict()
    PERS[ced] = dict(ced=ced, emp=g.emp.iloc[0], area=area_limpia(g.area.iloc[0]), tipo=g.tipo.iloc[0], pesos=w, nn=g.nn.iloc[0])
# Personas que no están en ningún árbol: datos dados por el cliente (16-12-2026)
#  · Pamela Marcela Carreño Salazar, Consultor de Selección: CC 1118294713, la evalúa Evelin Velásquez (Directora de
#    Gestión Humana de Proservis) → Proservis · Selección y Contratación, evaluación 180° (Auto 20 · Evaluador 80).
MANUAL = {"1118294713": dict(ced="1118294713", emp="PROSERVIS", area="Selección y Contratación", tipo="180",
                             pesos={"auto": 20, "jefe": 80}, nn=norm("PAMELA MARCELA CARRENO SALAZAR"))}
for k_, v_ in MANUAL.items():
    PERS.setdefault(k_, v_)
POR_NOMBRE = {}
for ced, p in PERS.items():
    POR_NOMBRE.setdefault(p["nn"], []).append(ced)

# ── Evaluación ──
d = pd.read_excel(SRC + "ptfinal.xlsx", dtype=str)
d["cal"] = pd.to_numeric(d.CALIFICACION, errors="coerce")
for c in ["EVALUADO", "EVALUADOR", "COMPETENCIA", "NOMBRE_COMPETENCIA"]:
    d[c] = d[c].map(limpio)
d["r"] = d.ROL.str.strip().str.upper().map(ROLMAP)
assert d.r.notna().all()


def tok(s): return set(norm(s).split())


cruce = {"cedula": 0, "nombre": [], "sin_arbol": []}


def buscar(cc, nombre):
    if cc in PERS:
        cruce["cedula"] += 1; return PERS[cc]
    n = norm(nombre)
    if n in POR_NOMBRE and len(POR_NOMBRE[n]) == 1:
        cruce["nombre"].append(tc(nombre)); return PERS[POR_NOMBRE[n][0]]
    t = tok(nombre)
    cand = [c for c, p in PERS.items() if len(t & set(p["nn"].split())) >= 3 or (len(t) >= 3 and t <= set(p["nn"].split()))]
    if len(cand) == 1:
        cruce["nombre"].append(tc(nombre)); return PERS[cand[0]]
    cruce["sin_arbol"].append((cc, tc(nombre)))
    return None


def mezcla(prom, pesos):
    """prom: {rol: promedio}; pesos: {rol: %} del árbol → promedio ponderado con los roles que existen."""
    ws = {r: pesos.get(r, 0) for r in prom}
    if not sum(ws.values()):
        ws = {r: 1 for r in prom}
    t = sum(ws.values())
    return sum(prom[r] * ws[r] for r in prom) / t, {r: round(ws[r] / t * 100, 1) for r in prom}


emps = []
for cc, g in d.groupby("EVALUADO"):
    r0 = g.iloc[0]
    p = buscar(cc, r0.NOMBRE_EVALUADO)
    # Peso del árbol; si un rol tiene calificaciones pero el árbol no le da peso, se usa el estándar del tipo
    DEF = {"180": {"auto": 20, "jefe": 80, "colab": 20}, "360": {"auto": 30, "jefe": 50, "colab": 20}}[p["tipo"] if p else "180"]
    pesos = {r: ((p["pesos"].get(r) if p else None) or DEF[r]) for r in DEF}
    res = {}
    for dim in ["Competencias", "Valores"]:
        gd = g[g.COMPETENCIA == dim]
        prom = {r: s.mean() for r, s in ((r, gd[gd.r == r].cal.dropna()) for r in ["auto", "jefe", "colab"]) if len(s)}
        res[dim] = (mezcla(prom, pesos) if prom else (None, {})), prom
    comps = []
    for (dim, nc), gg in g.groupby(["COMPETENCIA", "NOMBRE_COMPETENCIA"]):
        prom = {r: s.mean() for r, s in ((r, gg[gg.r == r].cal.dropna()) for r in ["auto", "jefe", "colab"]) if len(s)}
        if prom:
            comps.append({"nombre": tc(nc) if nc.isupper() else nc, "grupo": dim, "puntaje": round(mezcla(prom, pesos)[0], 2)})
    (cv, cw), cprom = res["Competencias"]
    (vv, vw), vprom = res["Valores"]
    # Promedio de cada rol por dimensión (escala 1 a 4), para el Excel del informe
    roles_dim = {dm: {r: round(v, 3) for r, v in pr.items()} for dm, pr in (("Competencias", cprom), ("Valores", vprom))}
    allp = {r: s.mean() for r, s in ((r, g[g.r == r].cal.dropna()) for r in ["auto", "jefe", "colab"]) if len(s)}
    cp = None if cv is None else round(cv / 4 * 100, 1)
    vp = None if vv is None else round(vv / 4 * 100, 1)
    # Documento: la cédula del árbol (la plataforma a veces trae el número de contrato en lugar de la cédula)
    e = dict(CC=p["ced"] if p else cc, ID_PLATAFORMA=cc, NOMBRE=tc(r0.NOMBRE_EVALUADO), CARGO=limpio(r0.CARGO_EVALUADO).upper(),
             EMPRESA=p["emp"] if p else "SIN EMPRESA", AREA=p["area"] if p else "Sin área en el árbol",
             TIPO_EVAL=(p["tipo"] + "°") if p else "",
             JEFE=", ".join(sorted(tc(x) for x in g[g.r == "jefe"].NOMBRE_EVALUADOR.dropna().unique())),
             COMP_AUTO=None if "auto" not in allp else round(allp["auto"], 2),
             COMP_JEFE=None if "jefe" not in allp else round(allp["jefe"], 2),
             COMP_COLAB=None if "colab" not in allp else round(allp["colab"], 2), ROL3="Equipo",
             PESOS_ROL=cw or vw,
             COMP_ESCALA=None if cv is None else round(cv, 2), VAL_ESCALA=None if vv is None else round(vv, 2),
             PUNTAJE_DESEMPENO=cp, PUNTAJE_POTENCIAL=vp,
             NOTA_FINAL=None if cp is None or vp is None else round(cp * .7 + vp * .3, 1),
             ROLES_DIM=roles_dim,
             INDICADORES=[], COMPETENCIAS=sorted(comps, key=lambda c: -c["puntaje"]), FOTO="", FEEDBACK=[])
    e["REPORTA_A"] = e["JEFE"]
    # Completa solo si calificaron todos los roles que le tocan: autoevaluación y jefe (evaluador) siempre,
    # y equipo cuando el árbol le asigna peso. Se exige en Competencias y en Valores.
    req = ["auto", "jefe"] + (["colab"] if p and p["pesos"].get("colab") else [])
    tiene = {r: all(len(g[(g.COMPETENCIA == dm) & (g.r == r)].cal.dropna()) for dm in ["Competencias", "Valores"]) for r in req}
    NOMR = {"auto": "sin autoevaluación", "jefe": "sin evaluación del jefe", "colab": "sin evaluación del equipo"}
    faltan = [NOMR[r] for r in req if not tiene[r]]
    e["COMPLETO"] = cp is not None and vp is not None and not faltan
    if not e["COMPLETO"]:
        e["MOTIVO_INCOMPLETO"] = " · ".join(faltan) or "sin calificaciones"
    emps.append(e)

COMPS = sorted({c["nombre"] for e in emps for c in e["COMPETENCIAS"] if c["grupo"] == "Competencias"})
data = {
    "empresa": "PROSERVIS · AFFINE", "medicion": "Evaluación 2026",
    "fuente": "ptfinal.xlsx · ARBOL_DE_EVALUACION2025 - PT 4 · ARBOL_DE_EVALUACION2025 - AFFINE 2",
    "empresas": ["PROSERVIS", "AFFINE"],
    "reglas": {
        "comp_escala_max": 4, "dashboard_pct": True,
        "eje_x": {"nombre": "Competencias", "corto": "Comp.", "campo_escala": "COMP_ESCALA", "escala": 4,
                  "falta": "sin calificación de competencias"},
        "eje_y": {"nombre": "Valores", "corto": "Val.", "campo_escala": "VAL_ESCALA", "escala": 4,
                  "falta": "sin calificación de valores"},
        "nota_texto": "70% comp. + 30% valores", "nota_campo_escala": None,
        "grupos_competencias": [{"nombre": "Competencias", "items": COMPS}, {"nombre": "Valores", "resto": True}],
        "roles": ["auto", "jefe", "colab"],
    },
    "empleados": emps,
}
open(OUT, "w").write("""/**
 * Datos de evaluación PROSERVIS y AFFINE — generado por build_pt.py
 * Competencias y Valores en escala 1 a 4 (en % = nota / 4 × 100). Pesos por rol según los árboles.
 * Eje X (Desempeño) = Competencias · Eje Y (Potencial) = Valores. NOTA_FINAL = 70% comp. + 30% valores.
 * EMPRESA = PROSERVIS | AFFINE (el usuario elige ver una o ambas).
 */
window.EVAL_PT = """ + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")

E = pd.DataFrame(emps)
print("personas", len(E), "| completos", int(E.COMPLETO.sum()), E.EMPRESA.value_counts().to_dict())
print("cruce por cédula", cruce["cedula"], "| por nombre", cruce["nombre"], "| sin árbol", cruce["sin_arbol"])
print(E.groupby("EMPRESA").AREA.value_counts().to_dict())
print(E.PESOS_ROL.astype(str).value_counts().to_dict())
print(E[["PUNTAJE_DESEMPENO", "PUNTAJE_POTENCIAL", "NOTA_FINAL"]].describe().round(1).to_string())
falt = [(x["NOMBRE"], x["EMPRESA"], x["TIPO_EVAL"], sorted(set(["auto", "jefe"] + (["colab"] if x["TIPO_EVAL"] == "360°" else [])) - set(x["PESOS_ROL"]))) for x in emps]
print("roles sin calificar:", [f for f in falt if f[3]])
print("incompletos", int((~E.COMPLETO).sum()), E[~E.COMPLETO][["NOMBRE", "EMPRESA", "MOTIVO_INCOMPLETO"]].values.tolist())
print("árbol sin evaluación:", [(c, p["emp"], p["nn"]) for c, p in PERS.items()
       if c not in set(E.CC) and p["nn"] not in {norm(x) for x in E.NOMBRE}])
