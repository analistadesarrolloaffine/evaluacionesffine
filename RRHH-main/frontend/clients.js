/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║              CONFIGURACIÓN DE CLIENTES / USUARIOS               ║
 * ║                                                                  ║
 * ║  Para agregar un cliente nuevo:                                  ║
 * ║  1. Copia un bloque existente dentro del array CLIENTS           ║
 * ║  2. Cambia los valores (id, nombre, logo, color, usuarios)       ║
 * ║  3. Guarda y sube al repositorio git                             ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

const CLIENTS = [

  /* ─── KAIKA (datos locales de kaika_data.js) ─── */
  {
    id:        "kaika",
    nombre:    "KAIKA",
    logo:      "assets/kaika-logo.png",
    color:     "#1226b5",            // azul del logo Kaika
    apiUrl:    "",
    dataLocal: "EVAL_KAIKA",          // usa window.EVAL_KAIKA en vez de la API
    medicion:  "Evaluación de Desempeño 2026",

    usuarios: [
      { username: "kaika", password: "kaika2026", nombre: "Gestión Humana Kaika", rol: "admin" }
    ]
  },


  /* ─── UNIGAS (datos locales de unigas_data.js) ─── */
  {
    id:        "unigas",
    nombre:    "UNIGAS",
    logo:      "assets/unigas-logo.png",
    color:     "#c95a14",            // naranja del logo Unigas
    apiUrl:    "",
    dataLocal: "EVAL_UNIGAS",         // usa window.EVAL_UNIGAS en vez de la API
    medicion:  "Evaluación de Competencias 2026",

    usuarios: [
      { username: "unigas", password: "unigas2026", nombre: "Gestión Humana Unigas", rol: "admin" }
    ]
  },

  /* ─── LABORATORIOS EDO (datos locales de edo_data.js) ─── */
  {
    id:        "edo",
    nombre:    "LABORATORIOS EDO",
    logo:      "assets/edo-logo.png",
    color:     "#13489a",            // azul del logo EDO
    apiUrl:    "",
    dataLocal: "EVAL_EDO",            // usa window.EVAL_EDO en vez de la API
    medicion:  "Evaluación de Desempeño 2026",

    usuarios: [
      { username: "edo", password: "edo2026", nombre: "Gestión Humana EDO", rol: "admin" }
    ]
  },

  /* ─── CÁMARA DE COMERCIO DE PEREIRA (datos locales de ccp_data.js) ─── */
  {
    id:        "ccp",
    nombre:    "CÁMARA DE COMERCIO DE PEREIRA",
    logo:      "assets/ccp-logo.png",
    color:     "#0a4f73",            // azul petróleo del logo de la Cámara
    apiUrl:    "",
    dataLocal: "EVAL_CCP",            // usa window.EVAL_CCP en vez de la API
    extras:    [{ label: "Clima laboral 2026", url: "clima-ccp/index.html" }],   // botones extra en el dashboard
    medicion:  "Evaluación de Desempeño 2026",

    usuarios: [
      { username: "ccp", password: "ccp2026", nombre: "Gestión Humana CCP", rol: "admin" }
    ]
  },

  /* ─── PROSERVIS y AFFINE: un solo usuario ve las dos empresas (datos de pt_data.js) ─── */
  {
    id:        "pt",
    nombre:    "PROSERVIS · AFFINE",
    logo:      "assets/pt-logo.png",
    color:     "#108437",            // verde de Proservis
    apiUrl:    "",
    dataLocal: "EVAL_PT",
    medicion:  "Evaluación 2026",
    /* Selector de empresa: cada empleado trae EMPRESA = id. logoKey apunta a logos_data.js para los PDF. */
    empresas: [
      { id: "PROSERVIS", nombre: "PROSERVIS", logo: "assets/proservis-logo.png",    logoKey: "pt_proservis", color: "#108437" },
      { id: "AFFINE",    nombre: "AFFINE",    logo: "assets/affine-color-logo.png", logoKey: "pt_affine",    color: "#c1224a" }
    ],

    usuarios: [
      { username: "proservis", password: "proservis2026", nombre: "Gestión Humana", rol: "admin" }
    ]
  },

  /* ─── ARROW EXPLORATION (datos locales de arrow_data.js) ─── */
  {
    id:        "arrow",
    nombre:    "ARROW EXPLORATION",
    logo:      "assets/arrow-logo.png",
    color:     "#0f4a5e",            // azul petróleo del logo de Arrow
    apiUrl:    "",
    dataLocal: "EVAL_ARROW",
    medicion:  "Evaluación de Desempeño 2026",

    usuarios: [
      { username: "arrow", password: "arrow2026", nombre: "Gestión Humana Arrow", rol: "admin" }
    ]
  },

  /* ─── CLIENTE NUEVO (copiar este bloque) ─── */
  /*
  {
    id:       "acme",
    nombre:   "Acme Corp Ltda",
    logo:     "",
    color:    "#0ea5e9",
    apiUrl:   "https://api.acme.com/api/9box",
    medicion: "Q1-2025",

    usuarios: [
      { username: "rrhh.acme", password: "Acme2025!", nombre: "Gestión Humana", rol: "admin" }
    ]
  },
  */

];

/* ══════════════════════════════════════════════
   STORAGE — usa localStorage para compatibilidad
   con file:// y servidores locales
   ══════════════════════════════════════════════ */
const SESSION_KEY = "9box_session_v2";

function saveSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch(e) {
    console.error("[9box] No se pudo guardar sesión:", e);
  }
}

function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    // Validar que tenga los campos mínimos y que el cliente todavía exista
    const client = s && CLIENTS.find(c => c.id === s.clientId);
    if (!s || !s.username || !client) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    // Tomar siempre logo, color y fuente de datos actuales del cliente
    // (así una sesión abierta antes de un cambio queda al día)
    s.logo      = client.logo      || "";
    s.color     = client.color     || s.color;
    s.dataLocal = client.dataLocal || "";
    s.medicion  = client.medicion  || s.medicion;
    s.empresa   = client.nombre    || s.empresa;
    /* Clientes con varias empresas: aplicar la empresa elegida en el selector (o "ambas") */
    s.empresaSel = null;
    const emp = empresaElegida(client);
    if (emp) {
      s.empresaSel = emp.id;
      s.empresa    = emp.nombre;
      s.logo       = emp.logo  || s.logo;
      s.color      = emp.color || s.color;
      s.logoKey    = emp.logoKey;
    }
    return s;
  } catch(e) {
    console.error("[9box] Error leyendo sesión:", e);
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

/* ══════════════════════════════════════════════
   VARIAS EMPRESAS EN UN MISMO USUARIO (p. ej. Proservis y Affine)
   ══════════════════════════════════════════════ */
function _claveEmpresa(clientId) { return "9box_empresa_" + clientId; }

function empresaElegida(client) {
  if (!client || !client.empresas) return null;
  let id = null;
  try { id = sessionStorage.getItem(_claveEmpresa(client.id)); } catch (e) {}
  return client.empresas.find(x => x.id === id) || null;
}

/* logoKey (logos_data.js) de una empresa por su id, buscando en todos los clientes */
function logoKeyEmpresa(id) {
  for (const x of CLIENTS) {
    const m = (x.empresas || []).find(e => e.id === id);
    if (m) return m.logoKey;
  }
  return null;
}

/* Búsqueda por nombre o cédula (sin tildes ni mayúsculas). Devuelve una función que dice si el empleado coincide. */
function coincideBusqueda(texto) {
  const n = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const q = n(texto);
  if (!q) return () => true;
  const partes = q.split(/\s+/);
  return e => {
    const doc = n(e.CC) + " " + n(e.ID_PLATAFORMA);
    const nom = n(e.NOMBRE);
    return partes.every(p => nom.includes(p) || doc.includes(p.replace(/[.,]/g, "")));
  };
}

/* Deja solo los empleados de la empresa elegida (si eligió "Ambas", devuelve todos) */
function filtrarPorEmpresa(lista, session) {
  if (!session || !session.empresaSel) return lista;
  return (lista || []).filter(e => e.EMPRESA === session.empresaSel);
}

/* Pinta el selector de empresa dentro del elemento indicado; al cambiar recarga la página */
function pintarSelectorEmpresa(elId, session) {
  const el = document.getElementById(elId);
  const client = session && CLIENTS.find(c => c.id === session.clientId);
  if (!el || !client || !client.empresas) return;
  const opts = [`<option value="">Ambas empresas</option>`].concat(client.empresas.map(x =>
    `<option value="${x.id}" ${x.id === session.empresaSel ? "selected" : ""}>${x.nombre}</option>`));
  el.innerHTML = `<select id="filtro-empresa" title="Empresa">${opts.join("")}</select>`;
  el.querySelector("select").addEventListener("change", ev => {
    try {
      if (ev.target.value) sessionStorage.setItem(_claveEmpresa(client.id), ev.target.value);
      else sessionStorage.removeItem(_claveEmpresa(client.id));
    } catch (e) {}
    try { sessionStorage.removeItem("9box_empleados"); } catch (e) {}
    location.reload();
  });
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  // Limpiar caché de datos del empleado
  try { sessionStorage.removeItem("9box_empleados"); } catch(e) {}
  window.location.href = "login.html";
}

/**
 * Protege una página.
 * Retorna la sesión si existe, o redirige al login.
 * NO llama a esta función en login.html.
 */
function requireAuth() {
  const session = getSession();
  if (!session) {
    window.location.replace("login.html");
    return null;
  }
  return session;
}

/* ══════════════════════════════════════════════
   AUTENTICACIÓN
   ══════════════════════════════════════════════ */
function authenticate(username, password) {
  const user = (username || "").trim().toLowerCase();
  const pass = password || "";

  for (const client of CLIENTS) {
    const found = client.usuarios.find(
      u => (u.username || "").toLowerCase() === user && u.password === pass
    );
    if (found) {
      return {
        ok: true,
        session: {
          username:  found.username,
          nombre:    found.nombre,
          rol:       found.rol,
          clientId:  client.id,
          empresa:   client.nombre,
          logo:      client.logo   || "",
          color:     client.color  || "#1f6f8b",
          dataLocal: client.dataLocal || "",
          apiUrl:    client.apiUrl || "http://localhost:3000/api/9box",
          medicion:  client.medicion || "",
          loginAt:   Date.now()
        }
      };
    }
  }
  return { ok: false, error: "Usuario o contraseña incorrectos" };
}
