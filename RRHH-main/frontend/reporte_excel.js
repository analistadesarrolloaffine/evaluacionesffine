/* ═══════════════════════════════════════════════════════════════
   reporte_excel.js — Excel del informe general (SheetJS / XLSX)
   Hojas: Resumen · Personas · Competencias por persona · Por competencia
   Incluye a las personas con evaluación incompleta con lo que sí alcanzaron a calificar.
   Uso: ReporteExcel.generar(listaCompletos, { pendientes, empresa, medicion, filtro })
   ═══════════════════════════════════════════════════════════════ */
const ReporteExcel = (() => {
  const CB = 16, CA = 84;
  const NOMBRES = [["En Riesgo", "Bajo Desempeño", "Experto"], ["Dilema", "Core", "Pilar"], ["Enigma", "Potencial Alto", "Estrella"]];
  const n3 = v => v > CA ? 2 : v > CB ? 1 : 0;
  const R = () => window.REGLAS || {};
  const esc = () => window.COMP_ESCALA_MAX || 4;
  const pct = v => (v == null || isNaN(v)) ? null : Math.round(v * 10) / 1000;      // 85.3 → 0.853
  const pctEsc = v => (v == null || isNaN(v)) ? null : Math.round(v / esc() * 1000) / 1000;
  const NOM_ROL = { auto: "Autoevaluación", jefe: "Jefe", colab: "Colaborador" };
  const media = a => { a = a.filter(x => x != null && !isNaN(x)); return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null; };

  function roles() { return R().roles || ["auto", "jefe", "colab"]; }
  function nomRol(k, lista) {
    if (k === "colab") { const e = lista.find(x => x.ROL3); return e ? e.ROL3 : "Colaborador"; }
    return NOM_ROL[k];
  }
  function cuadrante(e) {
    if (e.PUNTAJE_DESEMPENO == null || e.PUNTAJE_POTENCIAL == null) return "";
    return NOMBRES[n3(e.PUNTAJE_POTENCIAL)][n3(e.PUNTAJE_DESEMPENO)];
  }
  /* orden de competencias según los grupos del cliente */
  function ordenCompetencias(todos) {
    const vistos = new Map();
    todos.forEach(e => (e.COMPETENCIAS || []).forEach(c => { if (!vistos.has(c.nombre)) vistos.set(c.nombre, c.grupo || ""); }));
    const nombres = [...vistos.keys()];
    const grupos = R().grupos_competencias || [];
    const usados = new Set(), out = [];
    grupos.forEach(g => {
      const items = g.resto ? nombres.filter(n => !usados.has(n) && !grupos.some(h => h.items && h.items.includes(n)))
                            : (g.items || []).filter(n => vistos.has(n));
      items.sort((a, b) => a.localeCompare(b, "es")).forEach(n => { if (!usados.has(n)) { usados.add(n); out.push([n, g.nombre]); } });
    });
    nombres.filter(n => !usados.has(n)).sort((a, b) => a.localeCompare(b, "es")).forEach(n => out.push([n, vistos.get(n) || "Competencias"]));
    return out;
  }

  /* hoja a partir de filas (array de arrays); fmt: { colIndex: "0.0%" } aplicado desde la fila 'desde' */
  function hoja(filas, fmt = {}, desde = 1, anchos = []) {
    const ws = XLSX.utils.aoa_to_sheet(filas);
    const rng = XLSX.utils.decode_range(ws["!ref"]);
    for (let r = desde; r <= rng.e.r; r++)
      for (const c in fmt) {
        const cell = ws[XLSX.utils.encode_cell({ r, c: +c })];
        if (cell && typeof cell.v === "number") cell.z = fmt[c];
      }
    ws["!cols"] = anchos.map(w => ({ wch: w }));
    return ws;
  }

  function generar(lista, opts = {}) {
    if (typeof XLSX === "undefined") { alert("No se pudo cargar la librería de Excel. Revisa la conexión y recarga la página."); return; }
    const pend = opts.pendientes || [];
    const todos = [...lista.map(e => ({ ...e, _ok: true })), ...pend.map(e => ({ ...e, _ok: false }))];
    if (!todos.length) { alert("No hay personas en el filtro actual."); return; }
    const rg = R(), ex = rg.eje_x || { nombre: "Desempeño" }, ey = rg.eje_y || { nombre: "Potencial" };
    const multi = new Set(todos.map(e => e.EMPRESA).filter(Boolean)).size > 1 || todos.some(e => e.EMPRESA);
    const rls = roles();
    const dims = todos.some(e => e.ROLES_DIM) ? Object.keys(todos.find(e => e.ROLES_DIM).ROLES_DIM) : [];
    const wb = XLSX.utils.book_new();

    /* ── Personas ── */
    const enc = [...(multi ? ["Empresa"] : []), "Nombre", "Documento", "Cargo", "Área", "Estado", "Motivo",
      `${ex.nombre} % (desempeño)`, `${ey.nombre} % (potencial)`, "Nota final %", "Cuadrante 9-Box"];
    rls.forEach(k => enc.push(`${nomRol(k, todos)} % (total)`));
    dims.forEach(dm => rls.forEach(k => enc.push(`${dm} · ${nomRol(k, todos)} %`)));
    rls.forEach(k => enc.push(`Peso ${nomRol(k, todos)}`));
    const filasP = [enc];
    todos.sort((a, b) => (a.EMPRESA || "").localeCompare(b.EMPRESA || "") || (a.AREA || "").localeCompare(b.AREA || "") || a.NOMBRE.localeCompare(b.NOMBRE));
    todos.forEach(e => {
      const f = [...(multi ? [e.EMPRESA || ""] : []), e.NOMBRE, e.CC, e.CARGO, e.AREA, e._ok ? "Completa" : "Incompleta",
        e._ok ? "" : (e.MOTIVO_INCOMPLETO || [e.PUNTAJE_DESEMPENO == null ? ex.falta : null, e.PUNTAJE_POTENCIAL == null ? ey.falta : null].filter(Boolean).join(" · ")),
        pct(e.PUNTAJE_DESEMPENO), pct(e.PUNTAJE_POTENCIAL), pct(e.NOTA_FINAL), e._ok ? cuadrante(e) : "Fuera del 9-Box"];
      const val = { auto: e.COMP_AUTO, jefe: e.COMP_JEFE, colab: e.COMP_COLAB };
      rls.forEach(k => f.push(pctEsc(val[k])));
      dims.forEach(dm => rls.forEach(k => f.push(pctEsc(e.ROLES_DIM && e.ROLES_DIM[dm] ? e.ROLES_DIM[dm][k] : null))));
      rls.forEach(k => f.push(e.PESOS_ROL && e.PESOS_ROL[k] != null ? e.PESOS_ROL[k] / 100 : null));
      filasP.push(f);
    });
    const o = multi ? 1 : 0, fmtP = {};
    for (let c = 6 + o; c < enc.length; c++) if (c !== 9 + o) fmtP[c] = "0.0%";
    const wsP = hoja(filasP, fmtP, 1, [...(multi ? [12] : []), 34, 13, 32, 26, 11, 34, 14, 14, 12, 16, ...Array(enc.length).fill(14)]);
    wsP["!autofilter"] = { ref: wsP["!ref"] };

    /* ── Competencias por persona (una columna por competencia) ── */
    const comps = ordenCompetencias(todos);
    const encC = [...(multi ? ["Empresa"] : []), "Nombre", "Cargo", "Área", "Estado", ...comps.map(([n, g]) => `${g} · ${n}`)];
    const filasC = [encC];
    todos.forEach(e => {
      const m = Object.fromEntries((e.COMPETENCIAS || []).map(c => [c.nombre, c.puntaje]));
      filasC.push([...(multi ? [e.EMPRESA || ""] : []), e.NOMBRE, e.CARGO, e.AREA, e._ok ? "Completa" : "Incompleta",
        ...comps.map(([n]) => pctEsc(m[n]))]);
    });
    const fmtC = {}; for (let c = 4 + o; c < encC.length; c++) fmtC[c] = "0.0%";
    const wsC = hoja(filasC, fmtC, 1, [...(multi ? [12] : []), 34, 32, 26, 11, ...comps.map(() => 18)]);
    wsC["!autofilter"] = { ref: wsC["!ref"] };

    /* ── Por competencia (solo evaluaciones completas, como el informe) ── */
    const filasK = [["Grupo", "Competencia", "Promedio %", "Personas"]];
    comps.forEach(([n, g]) => {
      const v = lista.map(e => (e.COMPETENCIAS || []).find(c => c.nombre === n)).filter(Boolean);
      filasK.push([g, n, pctEsc(media(v.map(c => c.puntaje))), v.length]);
    });
    const wsK = hoja(filasK, { 2: "0.0%" }, 1, [26, 44, 12, 10]);

    /* ── Resumen ── */
    const cont = {}; lista.forEach(e => { const q = cuadrante(e); cont[q] = (cont[q] || 0) + 1; });
    const filasR = [
      ["Informe general de evaluación"],
      ["Empresa", opts.empresa || ""], ["Medición", opts.medicion || ""],
      ["Fecha", new Date().toLocaleDateString("es-CO")], ["Filtro", opts.filtro || "Todas las áreas y cargos"],
      ["Reglas", `${ex.nombre} = desempeño · ${ey.nombre} = potencial · Nota final ${rg.nota_texto || ""} · cortes 9-Box ${CB} / ${CA}`],
      [],
      ["Personas en el 9-Box (evaluación completa)", lista.length],
      ["Evaluaciones incompletas (incluidas en las hojas con sus resultados parciales)", pend.length],
      [`Promedio ${ex.nombre}`, pct(media(lista.map(e => e.PUNTAJE_DESEMPENO)))],
      [`Promedio ${ey.nombre}`, pct(media(lista.map(e => e.PUNTAJE_POTENCIAL)))],
      ["Promedio nota final", pct(media(lista.map(e => e.NOTA_FINAL)))],
      ...rls.map(k => [`Promedio ${nomRol(k, todos)}`, pctEsc(media(lista.map(e => ({ auto: e.COMP_AUTO, jefe: e.COMP_JEFE, colab: e.COMP_COLAB })[k])))]),
      [],
      ["Cuadrante 9-Box", "Personas", "% del 9-Box"],
      ...["Estrella", "Potencial Alto", "Enigma", "Pilar", "Core", "Dilema", "Experto", "Bajo Desempeño", "En Riesgo"]
        .map(q => [q, cont[q] || 0, lista.length ? (cont[q] || 0) / lista.length : 0]),
    ];
    if (multi) {
      filasR.push([], ["Empresa", "En el 9-Box", "Incompletas", `Promedio ${ex.nombre}`, `Promedio ${ey.nombre}`, "Nota final"]);
      [...new Set(todos.map(e => e.EMPRESA || ""))].sort().forEach(em => {
        const l = lista.filter(e => (e.EMPRESA || "") === em);
        filasR.push([em || "Sin empresa", l.length, pend.filter(e => (e.EMPRESA || "") === em).length,
          pct(media(l.map(e => e.PUNTAJE_DESEMPENO))), pct(media(l.map(e => e.PUNTAJE_POTENCIAL))), pct(media(l.map(e => e.NOTA_FINAL)))]);
      });
    }
    const wsR = XLSX.utils.aoa_to_sheet(filasR);
    const iQ = filasR.findIndex(x => x[0] === "Cuadrante 9-Box");
    const iE = filasR.findIndex(x => x[0] === "Empresa" && x[1] === "En el 9-Box");
    filasR.forEach((fila, r) => fila.forEach((v, c) => {
      if (typeof v !== "number") return;
      const esPct = (String(fila[0]).startsWith("Promedio") && c === 1) ||
                    (r > iQ && (iE < 0 || r < iE) && c === 2) || (iE >= 0 && r > iE && c >= 3);
      if (esPct) wsR[XLSX.utils.encode_cell({ r, c })].z = "0.0%";
    }));
    wsR["!cols"] = [{ wch: 62 }, { wch: 22 }, { wch: 14 }, { wch: 18 }, { wch: 18 }, { wch: 14 }];

    XLSX.utils.book_append_sheet(wb, wsR, "Resumen");
    XLSX.utils.book_append_sheet(wb, wsP, "Personas");
    XLSX.utils.book_append_sheet(wb, wsC, "Competencias por persona");
    XLSX.utils.book_append_sheet(wb, wsK, "Por competencia");
    const fecha = new Date().toLocaleDateString("es-CO", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, "-");
    XLSX.writeFile(wb, `Informe_General_${(opts.empresa || "Empresa").replace(/[^\wÁÉÍÓÚÑáéíóúñ]+/g, "_")}_${fecha}.xlsx`);
  }
  return { generar };
})();
