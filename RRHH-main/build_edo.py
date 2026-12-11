"""Calcula los datos de LABORATORIOS EDO y genera frontend/edo_data.js.

Reglas (definidas por el cliente):
- Competencias: escala 1 a 4 (en % = nota / 4 × 100). Auto 40% · Jefe 60%.
- Indicadores: calificación del jefe en el reporte. Notas de 0 a 5 se leen sobre 5;
  el resto como % de cumplimiento (tope 100). Si el reporte no trae nota, se completa
  con INDICADORES_LAB_EDO_2026.xlsx cuando el bloque tiene nombre (o el cargo es único).
- Nota final = 70% indicadores + 30% competencias.
"""
import json, re, sys, unicodedata, warnings
import openpyxl
import pandas as pd

warnings.filterwarnings("ignore")
SRC = "/home/claude/edo/"
OUT = "/home/claude/build/RRHH-main/frontend/edo_data.js"


def norm_tokens(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().lower()
    return set(re.sub(r"[^a-z ]", " ", s).split())


def tc(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip().title()
    for w in [" De ", " Del ", " La ", " Los ", " Y ", " E "]:
        s = s.replace(w, w.lower())
    return s


AREA = {
    "Comercial": ["ANALISTA DE VENTAS", "AUXILIAR DE VENTAS", "GERENTE NACIONAL DE VENTAS", "GERENTE REGIONAL",
                  "JEFE DE VENTAS - ADMINISTRACION", "PROMOTOR DE VENTAS", "REPRESENTANTE DE VENTAS",
                  "ZOOTECNISTA CONSULTOR", "DISEÑADOR MULTIMEDIA Y MARKETING DIGITAL"],
    "Producción": ["LÍDER DE LÍNEAS", "OPERARIO DE ACONDICIONAMIENTO", "OPERARIO DE PROCESOS", "OPERARIO DE REVISION OPTICA",
                   "SUPERVISOR DE PROCESO", "SUPERVISOR DE PROCESOS (GENERALES)", "JEFE DE PRODUCCIÓN", "ASISTENTE DE PRODUCCIÓN"],
    "Mantenimiento": ["JEFE DE MANTENIMIENTO", "SUPERVISOR DE MANTENIMIENTO", "OPERARIO DE MANTENIMIENTO"],
    "Calidad": ["ANALISTA DE ASEGURAMIENTO", "ANALISTA DE MATERIAS PRIMAS", "ASISTENTE DE CALIDAD",
                "ASISTENTE DE DOCUMENTACION", "AUXILIAR DE CALIDAD"],
    "Dirección Científica": ["ANALISTA DE DIRECCIÓN CIENTIFICA", "ANALISTA DE DESARROLLO", "ANALISTA DE METODOLOGIAS"],
    "Bodega y Compras": ["AUXILIAR DE BODEGA DE PRODUCTO TERMINADO- BPT", "SUPERVISOR DE BODEGA DE PRODUCTO TERMINADO BPT",
                         "OPERARIO DE BODEGA DE MATERIALES Y MATERIAS PRIMAS", "JEFE DE COMPRAS", "ASISTENTE DE COMPRAS"],
    "Contabilidad y Finanzas": ["ANALISTA DE COSTOS", "ANALISTA DE CUENTAS POR PAGAR", "ANALISTA DE FACTURACION",
                                "ANALISTA DE TESORERIA", "AUXILIAR CONTABLE", "AUXILIAR DE ARCHIVO", "AUXILIAR DE FACTURACION",
                                "AUXILIAR DE CRÉDITO Y CARTERA", "COORDINADOR DE CREDITO Y CARTERA", "JEFE DE CONTABILIDAD",
                                "SUPERNUMERARIA CONTABLE"],
    "Talento Humano": ["ANALISTA DE NOMINA", "AUXILIAR DE GESTION HUMANA", "JEFE DE GESTION HUMANA",
                       "PSICOLOGA ORGANIZACIONAL", "COORDINADOR SST"],
    "Administración": ["ASISTENTE DE PRESIDENCIA", "MENSAJERO", "RECEPCION", "SERVICIOS GENERALES",
                       "SERVICIOS GENERALES Y LAVANDERIA", "ASISTENTE DE TI"],
}
CARGO_AREA = {c: a for a, cs in AREA.items() for c in cs}

# ── Reporte de la plataforma ──
d = pd.read_excel(SRC + "v6/ultimo.xlsx", sheet_name=0, dtype=str)   # ULTIMODEOD.xlsx (10-12-2026): reporteedo + 25 notas de indicadores de 8 vendedores
d["cal"] = pd.to_numeric(d.CALIFICACION, errors="coerce")
for c in ["EVALUADO", "EVALUADOR", "CARGO_EVALUADO"]:
    d[c] = d[c].str.strip()
d["R"] = d.ROL.map({"AUTOEVALUACIÓN": "AUTO", "JEFE": "JEFE"})
faltan_cargo = sorted(set(d.CARGO_EVALUADO) - set(CARGO_AREA))
assert not faltan_cargo, faltan_cargo


def ind_pct(v):
    """0–5 → sobre 5; mayor a 5 → porcentaje (tope 100)."""
    if pd.isna(v):
        return None
    return v / 5 * 100 if v <= 5 else min(v, 100.0)


# ── Archivo complementario de indicadores ──
wb = openpyxl.load_workbook(SRC + "indicadores_lab_edo_2026.xlsx", data_only=True)
ws = wb.active
bloques, cur = [], None
for r in range(3, ws.max_row + 1):
    cargo, ind, val = ws.cell(r, 2).value, ws.cell(r, 3).value, ws.cell(r, 4).value
    if cargo:
        cargo = re.sub(r"\s+", " ", str(cargo)).strip()
        if cur is None or cargo != cur["etiqueta"] or cargo.startswith("Representante"):
            # cada grupo de 4 filas "Representante de Ventas" es una persona distinta
            if not (cur and cargo == cur["etiqueta"] and cargo.startswith("Representante") and len(cur["items"]) < 4):
                cur = {"etiqueta": cargo, "items": []}
                bloques.append(cur)
    if ind and cur is not None:
        cur["items"].append({"indicador": re.sub(r"\s+", " ", str(ind)).strip(),
                             "valor": None if val in (None, "") else float(val)})

personas = d.groupby("EVALUADO").agg(nom=("NOMBRE_EVALUADO", "first"), cargo=("CARGO_EVALUADO", "first")).reset_index()
CARGO_UNICO = {"Supervisor BPT": "SUPERVISOR DE BODEGA DE PRODUCTO TERMINADO BPT",
               "Gerente Nal de Ventas": "GERENTE NACIONAL DE VENTAS"}
archivo_por_cc, sin_asignar = {}, []
for b in bloques:
    et = b["etiqueta"]
    cc = None
    if not et.startswith(("Representante", "Gerente", "Director", "Supervisor")):
        nombre = re.sub(r"[()]", " ", et.split("-", 1)[-1] if "-" in et else et)
        tok = norm_tokens(nombre) - norm_tokens("auxiliar bpt asistente de ti jefe contabilidad analista tesoreria aseguramiento documentacion detesoreria")
        m = personas[personas.nom.map(lambda x: bool(tok) and tok <= norm_tokens(x))]
        if len(m) == 1:
            cc = m.iloc[0].EVALUADO
    if cc is None and et in CARGO_UNICO:
        m = personas[personas.cargo == CARGO_UNICO[et]]
        if len(m) == 1:
            cc = m.iloc[0].EVALUADO
    if cc:
        archivo_por_cc[cc] = b
    else:
        sin_asignar.append(et)

# ── Indicadores de Mercadeo y Ventas (por cédula) ──
# Versión 2 del archivo (el cliente reescaló "Gastos de Ventas / Valor Ventas"). Todos los indicadores
# entran al promedio y todo valor por encima de 100 % cuenta como 100 %.
mv = pd.read_excel(SRC + "v3/mercadeo2.xlsx", sheet_name=0, header=2, dtype=str)[["CARGO", "INDICADOR", "SEPT", "CÉDULA"]].dropna(how="all")
mv["CÉDULA"] = mv["CÉDULA"].str.strip().str.replace(".0", "", regex=False)
mv["v"] = pd.to_numeric(mv.SEPT, errors="coerce")
mercadeo_por_cc = {}
for cc_, gm in mv.groupby("CÉDULA"):
    mercadeo_por_cc[cc_] = [{"indicador": re.sub(r"\s+", " ", x.INDICADOR).strip(), "valor": None if pd.isna(x.v) else float(x.v)}
                            for x in gm.itertuples()]
es_gasto = lambda t: bool(re.search(r"gastos?\s*(de\s*)?ventas?\s*/", t, re.I))
# "Gastos de Ventas / Valor Ventas" es una razón de gasto (más bajo es mejor), no un % de cumplimiento:
# se muestra como dato y no entra al promedio (decisión del usuario, 04-12-2026).

# ── Indicadores Laboratorios EDO 2026 con cédula (ENE-OCT) — fuente principal para quien aparezca ──
ic = pd.read_excel(SRC + "v4/ind_cedula.xlsx", sheet_name=0, header=1, dtype=str)
ic = ic[ic["INDICADOR"].notna() & ic["CÉDULA"].notna()]
ic["c"] = ic["CÉDULA"].str.strip().str.replace(".0", "", regex=False)
ic["v"] = pd.to_numeric(ic["ENE-OCT"], errors="coerce")
cedula_por_cc, corregidos = {}, []
for cc_, gm in ic.groupby("c", sort=False):
    items = [{"indicador": re.sub(r"\s+", " ", x.INDICADOR).strip(), "valor": None if pd.isna(x.v) else float(x.v)} for x in gm.itertuples()]
    # Julio Alfaro: al archivo le falta Ventas/Presupuesto; se toma del archivo de Mercadeo (mismo dato)
    tiene = {re.sub(r"\W", "", i["indicador"]).lower() for i in items}
    for it in mercadeo_por_cc.get(cc_, []):
        if re.sub(r"\W", "", it["indicador"]).lower() not in tiene and it["valor"] is not None:
            items.append(dict(it, completado=True))
    # Valores que el archivo de Mercadeo v2 corrigió (×10: 0,07→0,7 cartera; 0,127→1,27 visitas): se usa el corregido
    mv_ = {re.sub(r"\W", "", it["indicador"]).lower(): it["valor"] for it in mercadeo_por_cc.get(cc_, [])}
    for it in items:
        k_ = re.sub(r"\W", "", it["indicador"]).lower(); v2 = mv_.get(k_)
        if not es_gasto(it["indicador"]) and it["valor"] and v2 and abs(v2 - it["valor"] * 10) < 1e-9:
            corregidos.append((cc_, it["indicador"], it["valor"], v2)); it["valor"] = v2
    cedula_por_cc[cc_] = items

# ── INDICADORES_EDO_GRUPO_3 (área contable, TOTAL AÑO, por cédula) — misma prioridad que el archivo con cédula ──
g3 = pd.read_excel(SRC + "v5/grupo3.xlsx", sheet_name=0, header=2, dtype=str)
g3 = g3[g3["INDICADOR"].notna() & g3["Cedula"].notna()]
g3["c"] = g3["Cedula"].str.strip().str.replace(".0", "", regex=False)
g3["v"] = pd.to_numeric(g3["TOTAL AÑO"], errors="coerce")
grupo3_cc = set()
for cc_, gm in g3.groupby("c", sort=False):
    assert cc_ not in cedula_por_cc, cc_
    cedula_por_cc[cc_] = [{"indicador": re.sub(r"\s+", " ", x.INDICADOR).strip(), "valor": None if pd.isna(x.v) else float(x.v)} for x in gm.itertuples()]
    grupo3_cc.add(cc_)

# ── Indicadores enviados por Yenyfer Collazos por chat (09-12-2026), Wilmer Noreña, Analista de Metodologías ──
# "Oportunidad revisión de reportes: no se ha realizado esta actividad" → se muestra, pero no entra al promedio.
MANUAL_CC = {"1118289681": [
    ("% Cumplimiento del plan maestro de validaciones de metodologías", 0.95),
    ("Proyectos metodológicos", 0.90),
    ("Cumplimiento documentación técnica", 0.90),
    ("Calidad de documentación técnica", 0.95),
    ("% de mejoramiento en las metodologías actuales", 0.95),
    ("% Capacitaciones", 0.90),
    ("Oportunidad revisión de reportes (actividad no realizada)", None),
]}
for cc_, its in MANUAL_CC.items():
    assert cc_ not in cedula_por_cc, cc_
    cedula_por_cc[cc_] = [{"indicador": a, "valor": v} for a, v in its]


def inds_de(items, grupo):
    out = []
    for it in items:
        g = es_gasto(it["indicador"])
        out.append({"grupo": grupo + (" · dato, no entra al promedio" if g else ""),
                    "objetivo": it["indicador"], "calificacion": it["valor"],
                    "pct": None if g or it["valor"] is None else round(min(it["valor"] * 100, 100.0), 1)})
    return out

# ── Áreas reales: columna J (ÁREA O DEPARTAMENTO) de la matriz, por cédula ──
AREA_NOMBRE = {"TECNICA Y DE OPERACIONES": "Técnica y de Operaciones", "MERCADEO Y VENTAS - NACIO": "Mercadeo y Ventas - Nacional",
               "MERCADEO Y VENTAS -ADMON": "Mercadeo y Ventas - Admon", "ADMINISTRATIVA Y FINANCIERA": "Administrativa y Financiera",
               "CONTROL DE CALIDAD": "Control de Calidad", "COMERCIAL Y MERCADEO": "Comercial y Mercadeo",
               "ASEGURAMIENTO DE CALIDAD": "Aseguramiento de Calidad", "DIRECCIÓN CIENTÍFICA": "Dirección Científica"}
mz = pd.read_excel(SRC + "v3/matriz.xlsx", sheet_name="USUARIOS", header=1, dtype=str)
mz.columns = [str(c).strip() for c in mz.columns]
mz = mz.dropna(subset=["CÉDULA"])
mz["ced"] = mz["CÉDULA"].str.strip().str.replace(".0", "", regex=False)
mz["area"] = mz["ÁREA O DEPARTAMENTO"].str.strip().map(AREA_NOMBRE)
assert mz.area.notna().all(), set(mz["ÁREA O DEPARTAMENTO"]) - set(AREA_NOMBRE)
mz["tok"] = (mz["NOMBRES"].fillna("") + " " + mz["APELLIDOS"].fillna("")).map(norm_tokens)
AREA_CC = dict(zip(mz.ced, mz.area))
AREA_POR_CARGO = {"OPERARIO DE ACONDICIONAMIENTO": "Técnica y de Operaciones", "AUXILIAR DE CALIDAD": "Control de Calidad"}
area_origen = {"cédula": 0, "nombre": 0, "cargo": []}


def area_real(cc, nombre, cargo):
    base = cc.split("-")[0]
    if base in AREA_CC:
        area_origen["cédula"] += 1
        return AREA_CC[base]
    t = norm_tokens(nombre)
    m = mz[mz.tok.map(lambda x: len(t & x) >= 3)]
    if len(m) == 1:
        area_origen["nombre"] += 1
        return m.iloc[0].area
    area_origen["cargo"].append(tc(nombre))
    return AREA_POR_CARGO[cargo]


# ── Cálculo por persona ──
def role_w(a, j):
    if a and j:
        return {"AUTO": .4, "JEFE": .6}
    if a:
        return {"AUTO": 1.0}
    if j:
        return {"JEFE": 1.0}
    return {}


emps, fuente_ind = [], {"indicadores2026": 0, "reporte": 0, "mercadeo": 0, "archivo": 0, "ninguna": 0}
for cc, g in d.groupby("EVALUADO"):
    gc = g[g.COMPETENCIA == "Competencias"]
    prom = {r: gc[gc.R == r].cal.dropna() for r in ["AUTO", "JEFE"]}
    prom = {r: (s.mean() if len(s) else None) for r, s in prom.items()}
    w = role_w(prom["AUTO"] is not None, prom["JEFE"] is not None)
    comp = sum(prom[r] * x for r, x in w.items()) if w else None

    comps = []
    for nc, gg in gc.groupby("NOMBRE_COMPETENCIA"):
        pr = {r: gg[gg.R == r].cal.dropna().mean() for r in ["AUTO", "JEFE"]}
        pr = {r: v for r, v in pr.items() if not pd.isna(v)}
        if not pr:
            continue
        ww = role_w("AUTO" in pr, "JEFE" in pr)
        comps.append({"nombre": nc.strip(), "puntaje": round(sum(pr[r] * x for r, x in ww.items()), 2)})

    gi = g[(g.COMPETENCIA == "Indicadores") & (g.ROL == "JEFE")].copy()
    gi["pct"] = gi.cal.map(ind_pct)
    inds = [{"grupo": r.NOMBRE_COMPETENCIA.strip(), "objetivo": re.sub(r"\s+", " ", r.COMPORTAMIENTO_DESC).strip(),
             "calificacion": None if pd.isna(r.cal) else float(r.cal),
             "pct": None if r.pct is None or pd.isna(r.pct) else round(float(r.pct), 1)}
            for r in gi.drop_duplicates("COMPORTAMIENTO_DESC").itertuples()]
    vals = [i["pct"] for i in inds if i["pct"] is not None]
    fuente = "reporte"
    if cc.split("-")[0] in cedula_por_cc:
        inds = inds_de(cedula_por_cc[cc.split("-")[0]], "Indicadores área contable 2026 (total año)" if cc.split("-")[0] in grupo3_cc else "Indicadores 2026 (enviados por Gestión Humana)" if cc.split("-")[0] in MANUAL_CC else "Indicadores Laboratorios EDO 2026 (ene-oct)")
        vals = [i["pct"] for i in inds if i["pct"] is not None]
        fuente = "indicadores2026"
    if not vals and cc.split("-")[0] in mercadeo_por_cc:
        inds = inds_de(mercadeo_por_cc[cc.split("-")[0]], "Indicadores Mercadeo y Ventas 2026")
        vals = [i["pct"] for i in inds if i["pct"] is not None]
        fuente = "mercadeo"
    if not vals and cc in archivo_por_cc:
        b = archivo_por_cc[cc]
        inds = [{"grupo": "Archivo de indicadores 2026", "objetivo": it["indicador"], "calificacion": it["valor"],
                 "pct": None if it["valor"] is None else round(min(it["valor"] * 100, 100.0), 1)} for it in b["items"]]
        vals = [i["pct"] for i in inds if i["pct"] is not None]
        fuente = "archivo"
    ind = sum(vals) / len(vals) if vals else None
    fuente_ind[fuente if vals else "ninguna"] += 1

    cp = None if comp is None else round(comp / 4 * 100, 1)
    ip = None if ind is None else round(ind, 1)
    r0 = g.iloc[0]
    e = dict(CC=cc, NOMBRE=tc(r0.NOMBRE_EVALUADO), CARGO=re.sub(r"\s+", " ", r0.CARGO_EVALUADO).strip(),
             AREA=area_real(cc, r0.NOMBRE_EVALUADO, r0.CARGO_EVALUADO.strip()),
             JEFE=", ".join(sorted(tc(x) for x in g[g.ROL == "JEFE"].NOMBRE_EVALUADOR.dropna().unique())),
             COMP_AUTO=None if prom["AUTO"] is None else round(prom["AUTO"], 2),
             COMP_JEFE=None if prom["JEFE"] is None else round(prom["JEFE"], 2),
             COMP_COLAB=None,
             PESOS_ROL={{"AUTO": "auto", "JEFE": "jefe"}[k]: round(v * 100, 1) for k, v in w.items()},
             COMP_ESCALA=None if comp is None else round(comp, 2),
             PUNTAJE_DESEMPENO=ip, PUNTAJE_POTENCIAL=cp,
             NOTA_FINAL=None if ip is None or cp is None else round(ip * .7 + cp * .3, 1),
             FUENTE_INDICADORES=fuente if vals else None,
             INDICADORES=inds, COMPETENCIAS=sorted(comps, key=lambda c: -c["puntaje"]), FOTO="")
    e["REPORTA_A"] = e["JEFE"]
    e["COMPLETO"] = ip is not None and cp is not None
    emps.append(e)

# ── Retroalimentación y plan de acción ──
f = pd.read_excel(SRC + "labedofeedback.xlsx", sheet_name=0, dtype=str)
a = pd.read_excel(SRC + "feedbackactionsedo.xlsx", sheet_name=0, dtype=str)
# actions_edo.xlsx (11-12-2026): otra exportación del plan de acción con las columnas corridas
# (ATT1 = acción, ATT3 = competencia, ATT4 = comportamiento/objetivo). Se suma a las anteriores.
a2 = pd.read_excel(SRC + "v7/actions.xlsx", sheet_name=0, dtype=str)
a2 = pd.DataFrame({"ID_FEEDBACK": a2.ID_FEEDBACK, "ACTIONS": a2.ATT1, "ATT1": a2.ATT4, "ATT3": a2.ATT3, "DATES": a2.DATES})
a = pd.concat([a, a2], ignore_index=True)
a["_k"] = a.ID_FEEDBACK.astype(str).str.replace(".0", "", regex=False) + "|" + a.ACTIONS.fillna("").str.strip().str.lower()
a = a.drop_duplicates("_k")
names = dict(zip(d.EVALUADOR, d.NOMBRE_EVALUADOR.map(tc)))
names.update(dict(zip(d.EVALUADO, d.NOMBRE_EVALUADO.map(tc))))
rol = {(r.EVALUADO, r.EVALUADOR): r.ROL for r in d[["EVALUADO", "EVALUADOR", "ROL"]].drop_duplicates().itertuples()}
ROLN = {"JEFE": "Jefe", "AUTOEVALUACIÓN": "Autoevaluación"}
idn = lambda x: str(x).replace(".0", "").strip() if pd.notna(x) else None
clean = lambda t: re.sub(r"\r\n?", "\n", str(t)).strip() if pd.notna(t) and str(t).strip() else None
f["id"] = f.ID_FEEDBACK.map(idn)
a["fid"] = a.ID_FEEDBACK.map(idn)
FB, nacc, acc_huerfanas = {}, 0, 0
for r in f.sort_values("CREATE_ON").itertuples():
    acc = [dict(competencia=(x.ATT3 or "").strip(), objetivo=clean(x.ATT1), accion=clean(x.ACTIONS), fecha=x.DATES)
           for x in a[a.fid == r.id].sort_values("DATES").itertuples()]
    nacc += len(acc)
    FB.setdefault(idn(r.ID_EMP), []).append(dict(
        evaluador=names.get(idn(r.ID_EMP_FEEDBACKER), "No especificado"), cc_evaluador=idn(r.ID_EMP_FEEDBACKER),
        rol=ROLN.get(rol.get((idn(r.ID_EMP), idn(r.ID_EMP_FEEDBACKER))), ""),
        aspectos=clean(r.FEEDBACK), recomendaciones=clean(r.ASPECTS), fecha=str(r.CREATE_ON)[:10], acciones=acc))
acc_huerfanas = int((~a.fid.isin(f.id)).sum())
for e in emps:
    e["FEEDBACK"] = FB.get(e["CC"], [])

data = {
    "empresa": "LABORATORIOS EDO", "medicion": "Evaluación de Desempeño 2026",
    "fuente": "Indicadores_Laboratorios_Edo_2026_con_cédula.xlsx · INDICADORES_EDO_GRUPO_3.xlsx · ULTIMODEOD.xlsx (reporte de la plataforma) · Mercadeo y Ventas 2026 v2 · INDICADORES_LAB_EDO_2026.xlsx · LABEDOFEEDBACK / FEEDBACKACTIONSEDO / actions_edo.xlsx",
    "reglas": {
        "comp_escala_max": 4,
        "dashboard_pct": True,
        "eje_x": {"nombre": "Indicadores", "corto": "Ind.", "campo_escala": None, "escala": None,
                  "falta": "sin calificación de indicadores"},
        "eje_y": {"nombre": "Competencias", "corto": "Comp.", "campo_escala": "COMP_ESCALA", "escala": 4,
                  "falta": "sin calificación de competencias"},
        "nota_texto": "70% ind. + 30% comp.", "nota_campo_escala": None,
    },
    "empleados": emps,
}
js = """/**
 * Datos de evaluación LABORATORIOS EDO — generado por build_edo.py
 * Competencias: escala 1 a 4 (en % = nota / 4 × 100). Auto 40% · Jefe 60%.
 * Indicadores (eje X): calificación del jefe; notas 0–5 se leen sobre 5, el resto en %.
 *   Si el reporte no trae nota, se completa con INDICADORES_LAB_EDO_2026.xlsx (bloques con nombre).
 * NOTA_FINAL = 70% indicadores + 30% competencias.
 * COMPLETO = false → falta indicadores o competencias; no se ubica en el 9box.
 */
window.EVAL_EDO = """ + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
try:
    prev = json.loads(open(OUT).read().split("window.EVAL_EDO = ", 1)[1].rstrip().rstrip(";"))["reglas"]
    for k_ in ("likert", "roles"):
        if k_ in prev:
            data["reglas"][k_] = prev[k_]
    js = js.split("window.EVAL_EDO = ")[0] + "window.EVAL_EDO = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
except (FileNotFoundError, IndexError):
    pass
open(OUT, "w").write(js)

E = pd.DataFrame(emps)
print("personas", len(E), "| completos", int(E.COMPLETO.sum()), "| indicadores por fuente", fuente_ind)
print("bloques del archivo sin asignar:", len(sin_asignar), sorted(set(sin_asignar)))
print("feedback: personas", sum(1 for e in emps if e["FEEDBACK"]), "| comentarios", sum(len(v) for v in FB.values()),
      "| acciones", nacc, "| acciones sin comentario", acc_huerfanas, "| fb sin persona", len(set(FB) - set(E.CC)))
print(E.PESOS_ROL.astype(str).value_counts().to_dict())
print(E.AREA.value_counts().to_dict())
print(E[["PUNTAJE_DESEMPENO", "PUNTAJE_POTENCIAL", "NOTA_FINAL"]].describe().round(1).to_string())
print("áreas:", {k: (v if isinstance(v, int) else len(v)) for k, v in area_origen.items()}, "| por cargo:", area_origen["cargo"])
print("indicadores por fuente:", fuente_ind)
print("corregidos con Mercadeo v2:", corregidos)
