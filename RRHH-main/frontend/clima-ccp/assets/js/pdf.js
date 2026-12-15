/* ═══════════════════════════════════════════════════════════════
   pdf.js — Descarga del reporte de clima en PDF (html2canvas + jsPDF)
   Recorre la portada, cada sección y el pie; captura cada bloque como imagen y lo
   acomoda en páginas A4 sin partir párrafos ni tarjetas (solo se parte un bloque si
   por sí solo es más alto que una página). Lo que tenga data-pdf="omitir" no se incluye.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  const btn = document.getElementById("btnPdf");
  if (!btn) return;

  const PAGE_W = 210, PAGE_H = 297, MX = 9, MT = 14, MB = 12;   // mm
  const CW = PAGE_W - 2 * MX, CH = PAGE_H - MT - MB;
  const TITULO = "Clima Organizacional 2026 · Cámara de Comercio de Pereira";

  function overlay(on, txt) {
    let o = document.getElementById("pdfOverlay");
    if (!o) {
      o = document.createElement("div"); o.id = "pdfOverlay";
      o.style.cssText = "position:fixed;inset:0;z-index:999;background:rgba(10,36,67,.55);display:flex;align-items:center;justify-content:center;color:#fff;font:600 18px var(--display,Arial)";
      document.body.appendChild(o);
    }
    o.textContent = txt || "Generando PDF…";
    o.style.display = on ? "flex" : "none";
  }

  /* Bloques a capturar: los hijos directos de cada sección; si un hijo es más alto que una
     página y tiene hijos, se baja un nivel (p. ej. el artículo del análisis o una cuadrícula). */
  function bloques(raiz, pxPorMm) {
    const out = [];
    const visitar = el => {
      if (el.matches('[data-pdf="omitir"]') || el.offsetHeight === 0) return;
      const altoMm = el.offsetHeight / pxPorMm;
      const hijos = [...el.children].filter(h => h.offsetHeight > 0);
      if (altoMm > CH * 0.9 && hijos.length > 1 && !el.matches("table, .table-wrap, canvas, svg")) hijos.forEach(visitar);
      else out.push(el);
    };
    [...raiz.children].forEach(visitar);
    return out;
  }

  /* html2canvas 1.4 no entiende color(srgb …) (lo que devuelve el navegador para color-mix, usado
     en el mapa de calor). Se pasa a rgba() en la copia que captura html2canvas. */
  const aRgb = v => String(v).replace(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)/g,
    (_, r, g, b, a) => `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a == null ? 1 : a})`);
  function arreglarColores(docClon) {
    const orig = [...document.querySelectorAll('[style*="color-mix"]')];
    const clon = [...docClon.querySelectorAll('[style*="color-mix"]')];
    clon.forEach((el, i) => {
      const o = orig[i]; if (!o) return;
      const cs = getComputedStyle(o);
      el.style.background = aRgb(cs.backgroundColor);
      el.style.color = aRgb(cs.color);
    });
  }

  async function generar() {
    if (typeof html2canvas === "undefined" || !window.jspdf) {
      alert("No se pudieron cargar las librerías para el PDF. Revisa la conexión y recarga la página.");
      return;
    }
    overlay(true);
    btn.disabled = true;
    const root = document.documentElement;
    const temaAntes = root.getAttribute("data-theme");
    root.setAttribute("data-theme", "light");                     // el PDF siempre en tema claro
    const tablas = [...document.querySelectorAll(".table-wrap")];
    const estilos = tablas.map(t => t.getAttribute("style"));
    tablas.forEach(t => { t.style.maxHeight = "none"; t.style.overflow = "visible"; });
    const toTop = document.getElementById("toTop"); if (toTop) toTop.style.visibility = "hidden";
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 350));

    try {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const fondo = getComputedStyle(document.body).backgroundColor || "#F4F6F9";
      let y = MT, pagina = 1;
      /* el fondo de cada página es el mismo de la página web, para que los bloques no se vean como recuadros */
      const rgb = (fondo.match(/\d+(\.\d+)?/g) || [244, 246, 249]).slice(0, 3).map(Number);
      const pintarFondo = () => { pdf.setFillColor(...rgb); pdf.rect(0, 0, PAGE_W, PAGE_H, "F"); };
      pintarFondo();
      const pie = () => {
        pdf.setFont("helvetica", "normal"); pdf.setFontSize(7); pdf.setTextColor(110, 120, 135);
        pdf.text(TITULO, MX, PAGE_H - 6);
        pdf.text("Página " + pagina, PAGE_W - MX, PAGE_H - 6, { align: "right" });
        pdf.text("Medición realizada por Affine · Uso interno", PAGE_W - MX, 7, { align: "right" });
      };
      const nuevaPagina = () => { pie(); pdf.addPage(); pagina++; y = MT; pintarFondo(); };

      const grupos = [document.querySelector("header.hero"), ...document.querySelectorAll("section.section"), document.querySelector(".footer-band")]
        .filter(Boolean).filter(el => !el.matches('[data-pdf="omitir"]'));

      for (let gi = 0; gi < grupos.length; gi++) {
        const g = grupos[gi];
        overlay(true, `Generando PDF… ${Math.round(gi / grupos.length * 100)}%`);
        // la portada y el pie van completos y a todo el ancho; las secciones se arman por bloques
        const completo = g.matches("header.hero, .footer-band");
        const cs = getComputedStyle(g);
        const anchoUtil = completo ? g.clientWidth : g.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const pxPorMm = anchoUtil / CW;
        const izq0 = g.getBoundingClientRect().left + (completo ? 0 : parseFloat(cs.paddingLeft));
        const lista = completo ? [g] : bloques(g, pxPorMm);
        if (!completo && gi > 0 && y > MT + 1) y += 4;                         // aire antes de cada sección

        for (let bi = 0; bi < lista.length; bi++) {
          const el = lista[bi];
          const canvas = await html2canvas(el, { scale: 2, backgroundColor: fondo, useCORS: true, logging: false,
                                                 windowWidth: document.documentElement.clientWidth, onclone: arreglarColores });
          const wMm = el.offsetWidth / pxPorMm, hMm = el.offsetHeight / pxPorMm;
          const xMm = MX + Math.max(0, (el.getBoundingClientRect().left - izq0) / pxPorMm);
          const esTitulo = el.matches(".section-title-bar, h3, h4, .an-h, .an-h2");
          // un título no se queda solo al final de la página
          const sig = lista[bi + 1];
          const extra = esTitulo && sig ? Math.min(sig.offsetHeight / pxPorMm, 40) : 0;
          if (hMm <= CH) {
            if (y + hMm + extra > MT + CH) nuevaPagina();
            pdf.addImage(canvas.toDataURL("image/jpeg", 0.82), "JPEG", xMm, y, wMm, hMm, undefined, "FAST");
            y += hMm + 2.2;
          } else {
            // bloque más alto que una página: se parte en tajadas
            const pxPorMmCanvas = canvas.width / wMm;
            let desde = 0;
            while (desde < canvas.height) {
              if (y > MT + 1 && (MT + CH - y) < 40) nuevaPagina();
              const dispMm = MT + CH - y;
              const altoPx = Math.min(canvas.height - desde, Math.floor(dispMm * pxPorMmCanvas));
              const c = document.createElement("canvas"); c.width = canvas.width; c.height = altoPx;
              c.getContext("2d").drawImage(canvas, 0, desde, canvas.width, altoPx, 0, 0, canvas.width, altoPx);
              pdf.addImage(c.toDataURL("image/jpeg", 0.82), "JPEG", xMm, y, wMm, altoPx / pxPorMmCanvas, undefined, "FAST");
              y += altoPx / pxPorMmCanvas + 2.2; desde += altoPx;
              if (desde < canvas.height) nuevaPagina();
            }
          }
        }
      }
      pie();
      pdf.save("Clima_Organizacional_CCP_2026.pdf");
    } catch (e) {
      console.error(e);
      alert("No se pudo generar el PDF: " + e.message);
    } finally {
      tablas.forEach((t, i) => { if (estilos[i] == null) t.removeAttribute("style"); else t.setAttribute("style", estilos[i]); });
      if (temaAntes == null) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", temaAntes);
      if (toTop) toTop.style.visibility = "";
      btn.disabled = false;
      overlay(false);
    }
  }
  btn.addEventListener("click", generar);
})();
