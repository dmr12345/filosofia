import { useState, useEffect } from "react";

/* ══════════════════════════════════════════════════════
   SUPABASE CONFIG
══════════════════════════════════════════════════════ */
const SUPA_URL = "https://tzlyskootrrmwiojcahu.supabase.co";
const SUPA_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR6bHlza29vdHJybXdpb2pjYWh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5NjUzNjcsImV4cCI6MjA5NTU0MTM2N30.2KQtOfK75o_fSxcrHymPAO6GJGwoX2o_s6o1FsEIDTU";
const HEADERS = { "Content-Type": "application/json", "apikey": SUPA_KEY, "Authorization": `Bearer ${SUPA_KEY}` };

async function sbGet(tabla, filtro = "") {
  const r = await fetch(`${SUPA_URL}/rest/v1/${tabla}?${filtro}&order=fecha.desc`, { headers: HEADERS });
  return r.json();
}
async function sbInsert(tabla, data) {
  const r = await fetch(`${SUPA_URL}/rest/v1/${tabla}`, {
    method: "POST", headers: { ...HEADERS, "Prefer": "return=representation" },
    body: JSON.stringify(data),
  });
  return r.json();
}
async function sbUpdate(tabla, id, data) {
  const r = await fetch(`${SUPA_URL}/rest/v1/${tabla}?id=eq.${id}`, {
    method: "PATCH", headers: { ...HEADERS, "Prefer": "return=representation" },
    body: JSON.stringify(data),
  });
  return r.json();
}
async function sbDelete(tabla, id) {
  await fetch(`${SUPA_URL}/rest/v1/${tabla}?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
}

/* ══════════════════════════════════════════════════════
   DATOS
══════════════════════════════════════════════════════ */
const TEMAS = ["Lógica", "Ética", "Epistemología"];
const HABILIDADES = [
  "Análisis de argumentos",
  "Identificación de falacias",
  "Evaluación de razonamientos",
  "Construcción de posturas fundamentadas",
];

const EJERCICIOS = [
  {
    id:1, tema:"Lógica", habilidad:"Identificación de falacias", tipo:"multiple",
    enunciado:'"Todos los que estudian mucho sacan buenas notas. Juan saca buenas notas. Por tanto, Juan estudia mucho." ¿Qué falacia contiene?',
    opciones:["Ad hominem","Afirmación del consecuente","Pendiente resbaladiza","Hombre de paja"],
    correcta:"Afirmación del consecuente",
    retro_ok:"¡Correcto! Este argumento comete la falacia de afirmación del consecuente. Si P→Q, y Q, no podemos concluir P — puede haber otras causas para Q.",
    retro_fail:"La falacia es la afirmación del consecuente: si la conclusión es verdadera no significa que la premisa también lo sea.",
  },
  {
    id:2, tema:"Ética", habilidad:"Análisis de argumentos", tipo:"vf",
    enunciado:'"El utilitarismo considera que las intenciones de una acción son más importantes que sus consecuencias." ¿Verdadero o falso?',
    opciones:["Verdadero","Falso"], correcta:"Falso",
    retro_ok:"¡Correcto! El utilitarismo es consecuencialista: evalúa las acciones por sus resultados, no por las intenciones del agente.",
    retro_fail:"Falso. El utilitarismo es consecuencialista: importan los resultados, no las intenciones. Eso es propio de Kant.",
  },
  {
    id:3, tema:"Epistemología", habilidad:"Evaluación de razonamientos", tipo:"multiple",
    enunciado:'"Pienso, luego existo" (Descartes). ¿Cuál es la crítica filosófica más sólida?',
    opciones:[
      "No tiene sentido pensar sin existir previamente",
      '"Pienso" ya presupone un sujeto, haciendo el argumento circular',
      "Descartes no podía saber que pensaba",
      "El argumento es correcto y no tiene críticas válidas",
    ],
    correcta:'"Pienso" ya presupone un sujeto, haciendo el argumento circular',
    retro_ok:"¡Excelente! La crítica de Lichtenberg: al decir 'pienso' se presupone un 'yo', haciendo redundante 'luego existo'.",
    retro_fail:"La crítica más sólida es la circularidad: 'pienso' ya presupone un sujeto pensante.",
  },
  {
    id:4, tema:"Lógica", habilidad:"Construcción de posturas fundamentadas", tipo:"argumento",
    enunciado:"Construye un argumento de mínimo 3 oraciones defendiendo o rechazando: 'La inteligencia artificial puede tener derechos morales'. Señala premisas y conclusión.",
    retro_ok:"Buen trabajo argumentando.", retro_fail:"Necesitas estructurar mejor con premisas y conclusión claras.",
  },
  {
    id:5, tema:"Ética", habilidad:"Identificación de falacias", tipo:"multiple",
    enunciado:'"No deberías criticar la política del gobierno porque tú no eres economista." ¿Qué falacia comete?',
    opciones:["Apelación a la autoridad","Ad hominem circunstancial","Pendiente resbaladiza","Falsa dicotomía"],
    correcta:"Ad hominem circunstancial",
    retro_ok:"¡Correcto! Ad hominem circunstancial: ataca las circunstancias del hablante en lugar de refutar el argumento.",
    retro_fail:"Es un ad hominem circunstancial: descalifica al hablante por sus circunstancias en vez de responder al argumento.",
  },
  {
    id:6, tema:"Epistemología", habilidad:"Análisis de argumentos", tipo:"vf",
    enunciado:'"El falsacionismo de Popper sostiene que una teoría es válida si puede demostrarse verdadera mediante experimentos." ¿Verdadero o falso?',
    opciones:["Verdadero","Falso"], correcta:"Falso",
    retro_ok:"¡Correcto! Popper dice lo contrario: una teoría es científica si puede ser falsable (refutable), no verificada.",
    retro_fail:"Falso. Para Popper una teoría es científica si puede ser refutada, no si puede probarse verdadera.",
  },
];

const ROL_COLORS = {
  Administrador: { bg:"#1a0a0a", text:"#f87171", border:"#7f1d1d" },
  Profesor:      { bg:"#0a1628", text:"#93c5fd", border:"#1e3a5f" },
  Estudiante:    { bg:"#0a1f17", text:"#6ee7b7", border:"#064e3b" },
};

/* ══════════════════════════════════════════════════════
   USUARIOS (Supabase)
══════════════════════════════════════════════════════ */
async function getUsuarios() {
  try {
    const data = await sbGet("usuarios");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {}
  // Si la tabla está vacía, insertar defaults
  const defaults = [
    { nombre:"Administrador",  usuario:"admin",         contrasena:"admin123",  rol:"Administrador", email:"admin@filosoft.cu",      activo:true },
    { nombre:"Dr. Luis García",usuario:"prof_garcia",   contrasena:"prof123",   rol:"Profesor",      email:"garcia@filosoft.cu",     activo:true },
    { nombre:"Daniel Martínez",usuario:"est_martinez",  contrasena:"est123",    rol:"Estudiante",    email:"martinez@est.cu",        activo:true },
    { nombre:"Ana Rodríguez",  usuario:"est_rodriguez", contrasena:"est456",    rol:"Estudiante",    email:"rodriguez@est.cu",       activo:true },
  ];
  for (const u of defaults) await sbInsert("usuarios", u);
  return await sbGet("usuarios");
}

async function loginUsuario(usuario, contrasena) {
  const r = await fetch(`${SUPA_URL}/rest/v1/usuarios?usuario=eq.${usuario}&contrasena=eq.${contrasena}&activo=eq.true`, { headers: HEADERS });
  const data = await r.json();
  return data?.[0] || null;
}

async function registrarUsuario(form) {
  // Verificar que no exista
  const r = await fetch(`${SUPA_URL}/rest/v1/usuarios?usuario=eq.${form.usuario}`, { headers: HEADERS });
  const existe = await r.json();
  if (existe?.length > 0) throw new Error("Ese nombre de usuario ya existe.");
  const data = await sbInsert("usuarios", { nombre:form.nombre, usuario:form.usuario, contrasena:form.contrasena, rol:form.rol, email:form.email, activo:true });
  return data?.[0];
}

/* ══════════════════════════════════════════════════════
   INTENTOS (Supabase)
══════════════════════════════════════════════════════ */
async function getIntentos() {
  return await sbGet("intentos");
}
async function insertarIntento(intento) {
  return await sbInsert("intentos", intento);
}

/* ══════════════════════════════════════════════════════
   IA
══════════════════════════════════════════════════════ */
async function iaRetro(enunciado, respuesta, esOk, base) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        model:"claude-sonnet-4-20250514", max_tokens:600,
        system:"Eres tutor experto en Filosofía. Da retroalimentación concisa (2-3 oraciones), motivadora y académica. Solo el texto sin preámbulos.",
        messages:[{ role:"user", content:`Ejercicio: ${enunciado}\nRespuesta: ${respuesta}\nCorrecta: ${esOk?"Sí":"No"}\nBase: ${base}\n\nRetroalimentación:` }],
      }),
    });
    const d = await r.json(); return d.content?.[0]?.text || base;
  } catch { return base; }
}
async function iaEvalArgumento(enunciado, respuesta) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        model:"claude-sonnet-4-20250514", max_tokens:600,
        system:`Evalúa argumentos filosóficos. Responde SOLO con JSON sin markdown:
{"puntuacion":0-100,"es_correcto":true/false,"retroalimentacion":"texto"}
es_correcto=true si puntuacion>=60.`,
        messages:[{ role:"user", content:`Tesis: ${enunciado}\n\nArgumento: ${respuesta}` }],
      }),
    });
    const d = await r.json();
    return JSON.parse((d.content?.[0]?.text||"{}").replace(/```json|```/g,"").trim());
  } catch { return { puntuacion:50, es_correcto:false, retroalimentacion:"No se pudo evaluar." }; }
}

/* ══════════════════════════════════════════════════════
   ESTILOS
══════════════════════════════════════════════════════ */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Sora:wght@600;700&display=swap');
*, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
:root {
  --brand:#4F46E5; --brand2:#7C3AED; --brandL:rgba(79,70,229,.15); --brandM:rgba(79,70,229,.3);
  --success:#10b981; --successL:rgba(16,185,129,.15);
  --danger:#f87171;  --dangerL:rgba(248,113,113,.15);
  --warn:#f59e0b;    --warnL:rgba(245,158,11,.15);
  --bg:#0D1B2E; --surface:#112240; --surfaceH:#1A3255;
  --border:#1E3A5F; --borderD:#2A4E7A;
  --t1:#E8F1FF; --t2:#94B8D8; --t3:#5A7FA0; --t4:#2E5070;
  --radius:12px; --shadow:0 1px 3px rgba(0,0,0,.3); --shadowM:0 4px 16px rgba(0,0,0,.4); --shadowL:0 10px 40px rgba(0,0,0,.5);
}
html,body { font-family:'Inter',sans-serif; font-size:16px; color:var(--t1); background:var(--bg); -webkit-font-smoothing:antialiased; }
::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:var(--border);border-radius:99px}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}
.fade-up{animation:fadeUp .3s ease both} .fade-in{animation:fadeIn .25s ease both}
.d1{animation-delay:.05s} .d2{animation-delay:.10s} .d3{animation-delay:.15s} .d4{animation-delay:.20s}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;font-family:'Inter',sans-serif;font-size:14px;font-weight:500;padding:9px 18px;border-radius:9px;cursor:pointer;transition:all .18s;border:1.5px solid transparent;white-space:nowrap}
.btn:disabled{opacity:.45;cursor:not-allowed;pointer-events:none}
.btn-primary{background:linear-gradient(135deg,var(--brand),var(--brand2));color:#fff;box-shadow:0 2px 8px rgba(79,70,229,.4)}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 4px 16px rgba(79,70,229,.5)}
.btn-outline{background:transparent;color:var(--t2);border-color:var(--border)}
.btn-outline:hover{background:var(--surfaceH);border-color:var(--borderD);color:var(--t1)}
.btn-danger{background:var(--dangerL);color:var(--danger);border-color:rgba(248,113,113,.3)}
.btn-danger:hover{background:rgba(248,113,113,.25)}
.btn-sm{padding:6px 13px;font-size:13px;border-radius:7px} .btn-block{width:100%}
.field label{display:block;font-size:13px;font-weight:500;color:var(--t2);margin-bottom:6px}
.input{width:100%;font-family:'Inter',sans-serif;font-size:14px;padding:10px 13px;border-radius:9px;border:1.5px solid var(--border);background:var(--surfaceH);color:var(--t1);outline:none;transition:border .18s,box-shadow .18s}
.input:focus{border-color:var(--brand);box-shadow:0 0 0 3px rgba(79,70,229,.15)}
.input::placeholder{color:var(--t4)} select.input{cursor:pointer} select.input option{background:var(--surface)}
.card{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow)}
.card-hover{transition:border-color .18s,box-shadow .18s,transform .18s;cursor:pointer}
.card-hover:hover{border-color:var(--brandD,#3730a3);box-shadow:var(--shadowM);transform:translateY(-2px)}
.badge{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;letter-spacing:.02em;text-transform:uppercase}
.nav-btn{display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:9px;font-family:'Inter',sans-serif;font-size:14px;font-weight:500;color:var(--t2);cursor:pointer;transition:all .15s;background:transparent;border:none;width:100%;text-align:left}
.nav-btn:hover{background:var(--surfaceH);color:var(--t1)}
.nav-btn.active{background:var(--brandL);color:#818cf8;border:1px solid var(--brandM)}
.nav-btn .icon{width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.nav-btn.active .icon{background:var(--brandM)} .nav-btn:not(.active) .icon{background:var(--surfaceH)}
.opt{width:100%;text-align:left;padding:13px 16px;font-family:'Inter',sans-serif;font-size:14px;border-radius:10px;cursor:pointer;transition:all .15s;border:1.5px solid var(--border);background:var(--surfaceH);color:var(--t1);line-height:1.5}
.opt:hover{border-color:var(--brand);background:var(--brandL)}
.opt.selected{border-color:var(--brand);background:var(--brandL);color:#818cf8;font-weight:500}
.pbar-track{height:7px;background:var(--surfaceH);border-radius:99px;overflow:hidden}
.pbar-fill{height:100%;border-radius:99px;transition:width .5s cubic-bezier(.4,0,.2,1)}
.spinner{width:17px;height:17px;border-radius:50%;border:2px solid rgba(79,70,229,.2);border-top-color:var(--brand);animation:spin .65s linear infinite;display:inline-block;flex-shrink:0}
.divider{height:1px;background:var(--border);margin:16px 0}
.avatar{border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Inter',sans-serif;font-weight:600;flex-shrink:0;background:linear-gradient(135deg,var(--brand),var(--brand2));color:#fff}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:40;animation:fadeIn .2s}
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--surface);color:var(--t1);border:1.5px solid var(--border);font-size:14px;font-weight:500;padding:11px 22px;border-radius:99px;box-shadow:var(--shadowL);z-index:200;animation:fadeUp .3s ease;white-space:nowrap}
@media(max-width:768px){
  .sidebar-desktop{display:none !important}
  .mobile-topbar{display:flex !important}
  .main-content{padding:16px !important;padding-top:72px !important}
  .grid-2col{grid-template-columns:1fr !important}
  .hide-mobile{display:none !important}
}
@media(min-width:769px){
  .sidebar-mobile{display:none !important}
  .mobile-topbar{display:none !important}
  .main-content{padding-top:32px !important}
}
`;

/* ══════════════════════════════════════════════════════
   COMPONENTES BASE
══════════════════════════════════════════════════════ */
function Avatar({ nombre, size=36 }) {
  const ini = nombre?.split(" ").slice(0,2).map(p=>p[0]).join("") || "?";
  return <div className="avatar" style={{width:size,height:size,fontSize:size*.36}}>{ini}</div>;
}
function Badge({ text, color="brand" }) {
  const M = {
    brand:  {bg:"var(--brandL)",   c:"#818cf8", b:"var(--brandM)"},
    success:{bg:"var(--successL)", c:"var(--success)", b:"rgba(16,185,129,.3)"},
    danger: {bg:"var(--dangerL)",  c:"var(--danger)",  b:"rgba(248,113,113,.3)"},
    warn:   {bg:"var(--warnL)",    c:"var(--warn)",    b:"rgba(245,158,11,.3)"},
    purple: {bg:"rgba(124,58,237,.15)", c:"#c084fc", b:"rgba(124,58,237,.3)"},
    teal:   {bg:"rgba(13,148,136,.15)", c:"#2dd4bf", b:"rgba(13,148,136,.3)"},
    gray:   {bg:"var(--surfaceH)", c:"var(--t2)", b:"var(--border)"},
  };
  const s = M[color]||M.brand;
  return <span className="badge" style={{background:s.bg,color:s.c,border:`1px solid ${s.b}`}}>{text}</span>;
}
function ProgressBar({ value, color="var(--brand)" }) {
  return <div className="pbar-track"><div className="pbar-fill" style={{width:`${Math.min(100,Math.max(0,value||0))}%`,background:color}}/></div>;
}
function StatCard({ label, value, sub, icon, color="var(--brand)" }) {
  return (
    <div className="card" style={{padding:"18px 20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <p style={{fontSize:12,fontWeight:500,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".05em",marginBottom:8}}>{label}</p>
          <p style={{fontSize:26,fontWeight:700,color,fontFamily:"'Sora',sans-serif",lineHeight:1}}>{value}</p>
          {sub && <p style={{fontSize:12,color:"var(--t3)",marginTop:5}}>{sub}</p>}
        </div>
        {icon && <span style={{fontSize:22}}>{icon}</span>}
      </div>
    </div>
  );
}
function Toast({ msg, onDone }) {
  useEffect(()=>{ const t=setTimeout(onDone,2800); return()=>clearTimeout(t); },[]);
  return <div className="toast">{msg}</div>;
}
function EmptyState({ icon, title, body }) {
  return (
    <div style={{textAlign:"center",padding:"56px 24px"}}>
      <div style={{fontSize:44,marginBottom:14}}>{icon}</div>
      <p style={{fontSize:17,fontWeight:600,color:"var(--t1)",marginBottom:6}}>{title}</p>
      <p style={{fontSize:14,color:"var(--t3)"}}>{body}</p>
    </div>
  );
}
function Loader({ text="Cargando…" }) {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 0",gap:16}}>
      <span className="spinner" style={{width:28,height:28,borderWidth:3}}/>
      <p style={{color:"var(--t3)",fontSize:14}}>{text}</p>
    </div>
  );
}

const TEMA_BADGE = { Lógica:"brand", Ética:"purple", Epistemología:"teal" };
const TIPO_LABEL = { multiple:"Opción múltiple", vf:"Verdadero/Falso", argumento:"Argumento libre" };
const TIPO_BADGE = { multiple:"brand", vf:"teal", argumento:"warn" };
const scoreColor = v => v>=70?"var(--success)":v>0?"var(--warn)":"var(--danger)";

/* ══════════════════════════════════════════════════════
   AUTH VIEW
══════════════════════════════════════════════════════ */
function AuthView({ onLogin }) {
  const [modo, setModo] = useState("login");
  const [form, setForm] = useState({usuario:"",contrasena:"",nombre:"",email:"",confirmar:"",rol:"Estudiante"});
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const f = (k,v) => setForm(p=>({...p,[k]:v}));

  const handleLogin = async () => {
    setErr(""); setLoading(true);
    try {
      const u = await loginUsuario(form.usuario, form.contrasena);
      if (!u) { setErr("Usuario o contraseña incorrectos."); setLoading(false); return; }
      onLogin(u);
    } catch { setErr("Error de conexión. Intenta de nuevo."); setLoading(false); }
  };

  const handleRegister = async () => {
    setErr("");
    if (!form.nombre||!form.usuario||!form.email||!form.contrasena) { setErr("Completa todos los campos."); return; }
    if (form.contrasena !== form.confirmar) { setErr("Las contraseñas no coinciden."); return; }
    if (form.contrasena.length < 6) { setErr("La contraseña debe tener al menos 6 caracteres."); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setErr("Introduce un correo válido."); return; }
    setLoading(true);
    try {
      const u = await registrarUsuario(form);
      if (!u) { setErr("Error al crear la cuenta. Intenta de nuevo."); setLoading(false); return; }
      onLogin(u);
    } catch(e) { setErr(e.message || "Error al registrarse."); setLoading(false); }
  };

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#0D1B2E 0%,#0A1628 50%,#0F2040 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <style>{STYLES}</style>
      <div aria-hidden style={{position:"fixed",inset:0,overflow:"hidden",pointerEvents:"none"}}>
        <div style={{position:"absolute",top:"-10%",right:"-5%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(79,70,229,.12) 0%,transparent 65%)"}}/>
        <div style={{position:"absolute",bottom:"-8%",left:"-4%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(30,90,160,.15) 0%,transparent 65%)"}}/>
      </div>
      <div style={{width:"100%",maxWidth:420,position:"relative"}}>
        <div className="fade-up" style={{textAlign:"center",marginBottom:28}}>
          <div style={{width:60,height:60,borderRadius:16,margin:"0 auto 14px",background:"linear-gradient(135deg,var(--brand),var(--brand2))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,boxShadow:"0 8px 24px rgba(79,70,229,.4)"}}>🏛</div>
          <h1 style={{fontFamily:"'Sora',sans-serif",fontSize:26,fontWeight:700,color:"var(--t1)",marginBottom:4}}>FiloSoft</h1>
          <p style={{color:"var(--t3)",fontSize:13}}>Plataforma de Pensamiento Crítico · UCI</p>
        </div>

        <div className="card fade-up d1" style={{padding:4,display:"flex",gap:4,marginBottom:16,borderRadius:13}}>
          {["login","register"].map(m=>(
            <button key={m} onClick={()=>{setModo(m);setErr("");}} style={{
              flex:1,padding:"9px 0",border:"none",borderRadius:10,cursor:"pointer",
              fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,transition:"all .18s",
              background:modo===m?"linear-gradient(135deg,var(--brand),var(--brand2))":"transparent",
              color:modo===m?"#fff":"var(--t3)",
              boxShadow:modo===m?"0 2px 8px rgba(79,70,229,.35)":"none",
            }}>{m==="login"?"Iniciar sesión":"Registrarse"}</button>
          ))}
        </div>

        <div className="card fade-up d2" style={{padding:"24px 22px"}}>
          {modo==="login" ? (
            <div>
              <div className="field" style={{marginBottom:14}}>
                <label>Usuario</label>
                <input className="input" value={form.usuario} onChange={e=>f("usuario",e.target.value)} placeholder="Ej: est_martinez" onKeyDown={e=>e.key==="Enter"&&handleLogin()}/>
              </div>
              <div className="field" style={{marginBottom:20}}>
                <label>Contraseña</label>
                <input className="input" type="password" value={form.contrasena} onChange={e=>f("contrasena",e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLogin()} placeholder="••••••••"/>
              </div>
              {err && <p style={{color:"var(--danger)",fontSize:13,marginBottom:14}}>⚠ {err}</p>}
              <button className="btn btn-primary btn-block" onClick={handleLogin} disabled={loading}>
                {loading ? <><span className="spinner"/>Verificando…</> : "Entrar →"}
              </button>
              <div className="divider"/>
              <p style={{fontSize:12,color:"var(--t3)",marginBottom:10,fontWeight:500}}>ACCESO RÁPIDO</p>
              <div style={{display:"grid",gap:6}}>
                {[{u:"admin",r:"Admin"},{u:"prof_garcia",r:"Profesor"},{u:"est_martinez",r:"Estudiante"}].map(c=>(
                  <button key={c.u} onClick={()=>{f("usuario",c.u);}} style={{
                    display:"flex",alignItems:"center",gap:10,padding:"8px 12px",
                    border:"1.5px solid var(--border)",borderRadius:8,background:"var(--surfaceH)",
                    cursor:"pointer",transition:"all .15s",fontFamily:"'Inter',sans-serif",
                  }}
                    onMouseEnter={e=>e.currentTarget.style.borderColor="var(--brand)"}
                    onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}>
                    <Avatar nombre={c.u} size={26}/>
                    <span style={{fontSize:13,fontWeight:500,color:"var(--t1)"}}>{c.u}</span>
                    <span style={{fontSize:12,color:"var(--t3)",marginLeft:4}}>{c.r}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:13}}>
              <div className="field"><label>Nombre completo</label><input className="input" value={form.nombre} onChange={e=>f("nombre",e.target.value)} placeholder="Ej: María González"/></div>
              <div className="field"><label>Correo electrónico</label><input className="input" type="email" value={form.email} onChange={e=>f("email",e.target.value)} placeholder="correo@ejemplo.cu"/></div>
              <div className="field"><label>Usuario</label><input className="input" value={form.usuario} onChange={e=>f("usuario",e.target.value.toLowerCase().replace(/\s/g,"_"))} placeholder="sin_espacios"/></div>
              <div className="field"><label>Rol</label>
                <select className="input" value={form.rol} onChange={e=>f("rol",e.target.value)}>
                  <option>Estudiante</option><option>Profesor</option>
                </select>
              </div>
              <div className="field"><label>Contraseña</label><input className="input" type="password" value={form.contrasena} onChange={e=>f("contrasena",e.target.value)} placeholder="Mínimo 6 caracteres"/></div>
              <div className="field"><label>Confirmar contraseña</label><input className="input" type="password" value={form.confirmar} onChange={e=>f("confirmar",e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleRegister()} placeholder="Repite la contraseña"/></div>
              {err && <p style={{color:"var(--danger)",fontSize:13}}>⚠ {err}</p>}
              <button className="btn btn-primary btn-block" onClick={handleRegister} disabled={loading}>
                {loading ? <><span className="spinner"/>Creando cuenta…</> : "Crear cuenta →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SIDEBAR / LAYOUT
══════════════════════════════════════════════════════ */
function Sidebar({ usuario, vista, setVista, onLogout, mobile, onClose }) {
  const menuEst  = [{id:"ejercicios",icon:"📝",label:"Ejercicios"},{id:"progreso",icon:"📊",label:"Mi progreso"}];
  const menuProf = [{id:"ejercicios",icon:"📝",label:"Ejercicios"},{id:"gestion",icon:"⚙️",label:"Gestión"},{id:"seguimiento",icon:"📈",label:"Seguimiento"}];
  const menuAdm  = [{id:"admin",icon:"👥",label:"Usuarios"},{id:"ejercicios",icon:"📝",label:"Ejercicios"},{id:"gestion",icon:"⚙️",label:"Gestión"}];
  const menu = usuario.rol==="Administrador"?menuAdm:usuario.rol==="Profesor"?menuProf:menuEst;
  const rc = ROL_COLORS[usuario.rol]||ROL_COLORS.Estudiante;
  const go = id => { setVista(id); if(onClose) onClose(); };

  return (
    <div style={{width:230,background:"var(--surface)",borderRight:"1.5px solid var(--border)",display:"flex",flexDirection:"column",height:"100%",
      ...(mobile?{position:"fixed",left:0,top:0,bottom:0,zIndex:50,boxShadow:"4px 0 20px rgba(0,0,0,.5)",animation:"slideIn .22s ease"}:{})}}>
      <div style={{padding:"20px 18px 16px",borderBottom:"1.5px solid var(--border)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:9,background:"linear-gradient(135deg,var(--brand),var(--brand2))",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>🏛</div>
          <div>
            <p style={{fontFamily:"'Sora',sans-serif",fontSize:16,fontWeight:700,color:"var(--t1)",lineHeight:1}}>FiloSoft</p>
            <p style={{fontSize:11,color:"var(--t3)"}}>Pensamiento Crítico</p>
          </div>
          {mobile && <button onClick={onClose} style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer",fontSize:20,color:"var(--t3)",padding:"4px 6px"}}>✕</button>}
        </div>
      </div>
      <nav style={{flex:1,padding:"12px 10px",overflowY:"auto"}}>
        <p style={{fontSize:11,fontWeight:600,color:"var(--t4)",letterSpacing:".07em",textTransform:"uppercase",padding:"6px 8px 8px"}}>Menú</p>
        {menu.map(m=>(
          <button key={m.id} className={`nav-btn${vista===m.id?" active":""}`} onClick={()=>go(m.id)}>
            <span className="icon">{m.icon}</span><span>{m.label}</span>
          </button>
        ))}
      </nav>
      <div style={{padding:"14px 14px 16px",borderTop:"1.5px solid var(--border)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <Avatar nombre={usuario.nombre} size={36}/>
          <div style={{minWidth:0}}>
            <p style={{fontSize:13,fontWeight:600,color:"var(--t1)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{usuario.nombre}</p>
            <span className="badge" style={{background:rc.bg,color:rc.text,border:`1px solid ${rc.border}`,marginTop:2}}>{usuario.rol}</span>
          </div>
        </div>
        <button className="btn btn-outline btn-block btn-sm" onClick={onLogout}>Cerrar sesión</button>
      </div>
    </div>
  );
}

function Layout({ usuario, vista, setVista, onLogout, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div style={{display:"flex",minHeight:"100vh",background:"var(--bg)"}}>
      <style>{STYLES}</style>
      <div className="sidebar-desktop" style={{width:230,flexShrink:0,position:"sticky",top:0,height:"100vh"}}>
        <Sidebar usuario={usuario} vista={vista} setVista={setVista} onLogout={onLogout}/>
      </div>
      {sidebarOpen && <>
        <div className="overlay" onClick={()=>setSidebarOpen(false)}/>
        <Sidebar usuario={usuario} vista={vista} setVista={setVista} onLogout={onLogout} mobile onClose={()=>setSidebarOpen(false)}/>
      </>}
      <div className="mobile-topbar" style={{display:"none",position:"fixed",top:0,left:0,right:0,height:56,background:"var(--surface)",borderBottom:"1.5px solid var(--border)",alignItems:"center",padding:"0 16px",gap:12,zIndex:30,boxShadow:"var(--shadow)"}}>
        <button onClick={()=>setSidebarOpen(true)} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"var(--t2)",padding:"4px 6px",borderRadius:7}}>☰</button>
        <div style={{display:"flex",alignItems:"center",gap:8,flex:1}}>
          <span style={{fontSize:18}}>🏛</span>
          <span style={{fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:16,color:"var(--t1)"}}>FiloSoft</span>
        </div>
        <Avatar nombre={usuario.nombre} size={32}/>
      </div>
      <main className="main-content" style={{flex:1,padding:"32px",overflowY:"auto"}}>
        {children}
      </main>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   EJERCICIOS
══════════════════════════════════════════════════════ */
function EjerciciosView({ usuario, intentos, onNuevoIntento }) {
  const [sel, setSel] = useState(null);
  const [respuesta, setRespuesta] = useState("");
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ftema, setFtema] = useState("Todos");
  const [fhab, setFhab] = useState("Todas");

  const filtrados = EJERCICIOS.filter(e=>(ftema==="Todos"||e.tema===ftema)&&(fhab==="Todas"||e.habilidad===fhab));

  const enviar = async () => {
    if (!respuesta.trim()) return;
    setLoading(true);
    let puntaje, esOk, retro;
    if (sel.tipo==="argumento") {
      const ev = await iaEvalArgumento(sel.enunciado, respuesta);
      puntaje=ev.puntuacion; esOk=ev.es_correcto; retro=ev.retroalimentacion;
    } else {
      esOk=respuesta===sel.correcta; puntaje=esOk?100:0;
      retro=await iaRetro(sel.enunciado,respuesta,esOk,esOk?sel.retro_ok:sel.retro_fail);
    }
    const intento = { ejercicio_id:sel.id, tema:sel.tema, habilidad:sel.habilidad, uid:usuario.id, nombre:usuario.nombre, respuesta, puntaje, es_ok:esOk };
    await insertarIntento(intento);
    onNuevoIntento({ ...intento, fecha:new Date().toISOString() });
    setResultado({ puntaje, esOk, retro });
    setLoading(false);
  };

  if (sel) return (
    <div style={{maxWidth:680,margin:"0 auto"}} className="fade-up">
      <button className="btn btn-outline btn-sm" onClick={()=>{setSel(null);setRespuesta("");setResultado(null);}} style={{marginBottom:22}}>← Volver</button>
      <div className="card" style={{padding:"26px 28px"}}>
        <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:18}}>
          <Badge text={sel.tema} color={TEMA_BADGE[sel.tema]||"brand"}/>
          <Badge text={sel.habilidad} color="purple"/>
          <Badge text={TIPO_LABEL[sel.tipo]||sel.tipo} color={TIPO_BADGE[sel.tipo]||"gray"}/>
        </div>
        <p style={{fontSize:15,lineHeight:1.75,color:"var(--t1)",marginBottom:26}}>{sel.enunciado}</p>
        {!resultado && (sel.tipo==="multiple"||sel.tipo==="vf") && (
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {sel.opciones.map(op=>(
              <button key={op} className={`opt${respuesta===op?" selected":""}`} onClick={()=>setRespuesta(op)}>{op}</button>
            ))}
            {respuesta && (
              <button className="btn btn-primary" onClick={enviar} disabled={loading} style={{marginTop:6}}>
                {loading?<><span className="spinner"/>Evaluando con IA…</>:"Enviar respuesta →"}
              </button>
            )}
          </div>
        )}
        {!resultado && sel.tipo==="argumento" && (
          <div>
            <textarea className="input" value={respuesta} onChange={e=>setRespuesta(e.target.value)} rows={6} placeholder="Escribe tu argumento. Señala claramente tus premisas y conclusión…" style={{resize:"vertical",lineHeight:1.7}}/>
            <button className="btn btn-primary" onClick={enviar} disabled={loading||!respuesta.trim()} style={{marginTop:12}}>
              {loading?<><span className="spinner"/>Evaluando con IA…</>:"Enviar argumento →"}
            </button>
          </div>
        )}
        {resultado && (
          <div className="fade-in" style={{borderRadius:11,padding:22,background:resultado.esOk?"var(--successL)":"var(--dangerL)",border:`1.5px solid ${resultado.esOk?"rgba(16,185,129,.3)":"rgba(248,113,113,.3)"}`}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:13}}>
              <div style={{width:40,height:40,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",background:resultado.esOk?"rgba(16,185,129,.15)":"rgba(248,113,113,.12)",fontSize:20}}>{resultado.esOk?"✓":"✗"}</div>
              <div>
                <p style={{fontWeight:600,fontSize:15,color:resultado.esOk?"var(--success)":"var(--danger)"}}>{resultado.esOk?"¡Respuesta correcta!":"Respuesta incorrecta"}</p>
                <p style={{fontSize:13,color:"var(--t3)"}}>Puntuación: {resultado.puntaje}/100</p>
              </div>
            </div>
            <p style={{fontSize:14,lineHeight:1.75,color:"var(--t2)"}}>{resultado.retro}</p>
            <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}>
              <button className="btn btn-outline btn-sm" onClick={()=>{setRespuesta("");setResultado(null);}}>Reintentar</button>
              <button className="btn btn-outline btn-sm" onClick={()=>{setSel(null);setRespuesta("");setResultado(null);}}>Otro ejercicio</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <div className="fade-up" style={{marginBottom:26}}>
        <h1 style={{fontFamily:"'Sora',sans-serif",fontSize:24,fontWeight:700,color:"var(--t1)",marginBottom:4}}>Banco de ejercicios</h1>
        <p style={{color:"var(--t3)",fontSize:14}}>{filtrados.length} ejercicios disponibles</p>
      </div>
      <div className="fade-up d1" style={{display:"flex",gap:10,marginBottom:22,flexWrap:"wrap"}}>
        <select className="input" value={ftema} onChange={e=>setFtema(e.target.value)} style={{width:"auto",minWidth:160}}>
          <option value="Todos">Todos los temas</option>
          {TEMAS.map(t=><option key={t}>{t}</option>)}
        </select>
        <select className="input" value={fhab} onChange={e=>setFhab(e.target.value)} style={{width:"auto",minWidth:200}}>
          <option value="Todas">Todas las habilidades</option>
          {HABILIDADES.map(h=><option key={h}>{h}</option>)}
        </select>
      </div>
      <div style={{display:"grid",gap:12}}>
        {filtrados.map((ej,i)=>{
          const mis=intentos.filter(it=>it.ejercicio_id===ej.id&&it.uid===usuario.id);
          const mejor=mis.length?Math.max(...mis.map(it=>it.puntaje)):null;
          return (
            <div key={ej.id} className="card card-hover fade-up" style={{padding:"18px 20px",animationDelay:`${i*.04}s`}} onClick={()=>{setSel(ej);setRespuesta("");setResultado(null);}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:11}}>
                    <Badge text={ej.tema} color={TEMA_BADGE[ej.tema]||"brand"}/>
                    <Badge text={TIPO_LABEL[ej.tipo]||ej.tipo} color={TIPO_BADGE[ej.tipo]||"gray"}/>
                  </div>
                  <p style={{fontSize:13,color:"var(--t2)",lineHeight:1.6}}>{ej.enunciado.slice(0,130)}…</p>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  {mejor!==null
                    ?<><p style={{fontSize:18,fontWeight:700,fontFamily:"'Sora',sans-serif",color:scoreColor(mejor)}}>{mejor}%</p><p style={{fontSize:11,color:"var(--t3)",marginTop:2}}>{mis.length} intento{mis.length!==1?"s":""}</p></>
                    :<span style={{fontSize:12,color:"var(--t4)"}}>Sin intentos</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PROGRESO
══════════════════════════════════════════════════════ */
function ProgresoView({ usuario, intentos }) {
  const mis=intentos.filter(i=>i.uid===usuario.id);
  const prom=mis.length?Math.round(mis.reduce((s,i)=>s+i.puntaje,0)/mis.length):0;
  const real=new Set(mis.map(i=>i.ejercicio_id)).size;
  const corr=mis.filter(i=>i.es_ok).length;
  const porHab=HABILIDADES.map(h=>{const hi=mis.filter(i=>i.habilidad===h);return{h,prom:hi.length?Math.round(hi.reduce((s,i)=>s+i.puntaje,0)/hi.length):null};});
  const porTema=TEMAS.map(t=>{const ti=mis.filter(i=>i.tema===t);return{t,prom:ti.length?Math.round(ti.reduce((s,i)=>s+i.puntaje,0)/ti.length):null};});

  return (
    <div>
      <div className="fade-up" style={{marginBottom:26}}>
        <h1 style={{fontFamily:"'Sora',sans-serif",fontSize:24,fontWeight:700,color:"var(--t1)",marginBottom:4}}>Mi progreso</h1>
        <p style={{color:"var(--t3)",fontSize:14}}>Seguimiento de tu aprendizaje</p>
      </div>
      <div className="fade-up d1" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:12,marginBottom:26}}>
        <StatCard label="Promedio"   value={`${prom}%`} icon="🎯" color={scoreColor(prom)} sub={prom>=70?"Excelente":prom>0?"Mejorable":"Sin datos"}/>
        <StatCard label="Realizados" value={`${real}/${EJERCICIOS.length}`} icon="📝"/>
        <StatCard label="Intentos"   value={mis.length} icon="🔄"/>
        <StatCard label="Correctas"  value={corr} icon="✅" color="var(--success)"/>
      </div>
      <div className="grid-2col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:22}}>
        <div className="card fade-up d2" style={{padding:"20px 22px"}}>
          <p style={{fontSize:12,fontWeight:600,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".05em",marginBottom:18}}>Por habilidad</p>
          {porHab.map(({h,prom})=>(
            <div key={h} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:13,color:"var(--t2)"}}>{h}</span>
                <span style={{fontSize:13,fontWeight:600,color:prom!==null?scoreColor(prom):"var(--t4)"}}>{prom!==null?`${prom}%`:"—"}</span>
              </div>
              <ProgressBar value={prom??0} color="var(--brand2)"/>
            </div>
          ))}
        </div>
        <div className="card fade-up d3" style={{padding:"20px 22px"}}>
          <p style={{fontSize:12,fontWeight:600,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".05em",marginBottom:18}}>Por tema</p>
          {porTema.map(({t,prom})=>(
            <div key={t} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:13,color:"var(--t2)"}}>{t}</span>
                <span style={{fontSize:13,fontWeight:600,color:prom!==null?scoreColor(prom):"var(--t4)"}}>{prom!==null?`${prom}%`:"—"}</span>
              </div>
              <ProgressBar value={prom??0} color={{Lógica:"var(--brand)",Ética:"var(--brand2)",Epistemología:"#0d9488"}[t]||"var(--brand)"}/>
            </div>
          ))}
        </div>
      </div>
      {mis.length>0
        ?<div className="card fade-up d4" style={{padding:"20px 22px"}}>
          <p style={{fontSize:12,fontWeight:600,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".05em",marginBottom:16}}>Historial reciente</p>
          {[...mis].reverse().slice(0,10).map((it,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 0",borderBottom:i<9?"1.5px solid var(--border)":"none"}}>
              <div>
                <p style={{fontSize:13,fontWeight:500,color:"var(--t1)"}}>{it.habilidad}</p>
                <p style={{fontSize:12,color:"var(--t3)",marginTop:2}}>{it.tema} · {new Date(it.fecha).toLocaleDateString("es-ES")}</p>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{fontSize:16,fontWeight:700,fontFamily:"'Sora',sans-serif",color:scoreColor(it.puntaje)}}>{it.puntaje}%</p>
                <p style={{fontSize:11,color:it.es_ok?"var(--success)":"var(--danger)",marginTop:2}}>{it.es_ok?"✓ Correcta":"✗ Incorrecta"}</p>
              </div>
            </div>
          ))}
        </div>
        :<EmptyState icon="📊" title="Sin datos aún" body="Completa ejercicios para ver tu progreso aquí."/>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SEGUIMIENTO
══════════════════════════════════════════════════════ */
function SeguimientoView({ intentos }) {
  const [detalle, setDetalle] = useState(null);
  const [users, setUsers] = useState([]);
  useEffect(()=>{ getUsuarios().then(u=>setUsers(u.filter(u=>u.rol==="Estudiante"))); },[]);

  const resumen = u => {
    const ei=intentos.filter(i=>i.uid===u.id);
    return{...u,total:ei.length,prom:ei.length?Math.round(ei.reduce((s,i)=>s+i.puntaje,0)/ei.length):0,corr:ei.filter(i=>i.es_ok).length,real:new Set(ei.map(i=>i.ejercicio_id)).size,list:ei};
  };
  const resums=users.map(resumen);
  const promGrupo=resums.length?Math.round(resums.reduce((s,e)=>s+e.prom,0)/resums.length):0;

  if (detalle) {
    const est=resumen(detalle);
    const porHab=HABILIDADES.map(h=>{const hi=est.list.filter(i=>i.habilidad===h);return{h,prom:hi.length?Math.round(hi.reduce((s,i)=>s+i.puntaje,0)/hi.length):null};});
    return (
      <div className="fade-up">
        <button className="btn btn-outline btn-sm" onClick={()=>setDetalle(null)} style={{marginBottom:22}}>← Volver</button>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:26}}>
          <Avatar nombre={est.nombre} size={50}/>
          <div>
            <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:700,color:"var(--t1)"}}>{est.nombre}</h2>
            <p style={{color:"var(--t3)",fontSize:13}}>@{est.usuario} · {est.email}</p>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:12,marginBottom:22}}>
          <StatCard label="Promedio"   value={`${est.prom}%`} color={scoreColor(est.prom)}/>
          <StatCard label="Intentos"   value={est.total}/>
          <StatCard label="Realizados" value={est.real}/>
          <StatCard label="Correctas"  value={est.corr} color="var(--success)"/>
        </div>
        <div className="card" style={{padding:"20px 22px"}}>
          <p style={{fontSize:12,fontWeight:600,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".05em",marginBottom:16}}>Progreso por habilidad</p>
          {porHab.map(({h,prom})=>(
            <div key={h} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span style={{fontSize:13,color:"var(--t2)"}}>{h}</span>
                <span style={{fontSize:13,fontWeight:600,color:prom!==null?scoreColor(prom):"var(--t4)"}}>{prom!==null?`${prom}%`:"—"}</span>
              </div>
              <ProgressBar value={prom??0} color="var(--brand)"/>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="fade-up" style={{marginBottom:26}}>
        <h1 style={{fontFamily:"'Sora',sans-serif",fontSize:24,fontWeight:700,color:"var(--t1)",marginBottom:4}}>Seguimiento</h1>
        <p style={{color:"var(--t3)",fontSize:14}}>Rendimiento grupal e individual</p>
      </div>
      <div className="fade-up d1" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:12,marginBottom:24}}>
        <StatCard label="Promedio grupo" value={`${promGrupo}%`} icon="📊" color={scoreColor(promGrupo)}/>
        <StatCard label="Total intentos" value={intentos.length} icon="🔄"/>
        <StatCard label="Activos" value={`${resums.filter(e=>e.total>0).length}/${users.length}`} icon="👤"/>
      </div>
      {users.length===0
        ?<Loader text="Cargando estudiantes…"/>
        :<div style={{display:"grid",gap:10}}>
          {resums.map((est,i)=>(
            <div key={est.id} className="card card-hover fade-up" style={{padding:"16px 20px",animationDelay:`${i*.05}s`}} onClick={()=>setDetalle(est)}>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <Avatar nombre={est.nombre} size={42}/>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{fontSize:14,fontWeight:600,color:"var(--t1)"}}>{est.nombre}</p>
                  <p style={{fontSize:12,color:"var(--t3)",marginTop:2}}>{est.total} intentos · {est.real} ejercicios</p>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  {est.total>0
                    ?<><p style={{fontSize:18,fontWeight:700,fontFamily:"'Sora',sans-serif",color:scoreColor(est.prom)}}>{est.prom}%</p><p style={{fontSize:11,color:"var(--t3)"}}>{est.corr} correctas</p></>
                    :<span style={{fontSize:12,color:"var(--t4)"}}>Sin actividad</span>}
                </div>
                <span style={{color:"var(--t4)",marginLeft:6,fontSize:16}}>›</span>
              </div>
            </div>
          ))}
        </div>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   GESTIÓN
══════════════════════════════════════════════════════ */
function GestionView() {
  const [lista, setLista] = useState(EJERCICIOS);
  const [modo, setModo] = useState("lista");
  const [toast, setToast] = useState("");
  const empty={tema:"Lógica",habilidad:HABILIDADES[0],tipo:"multiple",enunciado:"",opciones:["","","",""],correcta:"",retro_ok:"",retro_fail:""};
  const [form, setForm] = useState(empty);
  const f=(k,v)=>setForm(p=>({...p,[k]:v}));

  const guardar=()=>{ if(!form.enunciado.trim())return; setLista(p=>[...p,{...form,id:Date.now()}]); setModo("lista"); setForm(empty); setToast("✓ Ejercicio guardado"); };
  const eliminar=id=>{ setLista(p=>p.filter(e=>e.id!==id)); setToast("Ejercicio eliminado"); };

  if (modo==="nuevo") return (
    <div style={{maxWidth:640}} className="fade-up">
      <button className="btn btn-outline btn-sm" onClick={()=>setModo("lista")} style={{marginBottom:22}}>← Cancelar</button>
      <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:700,color:"var(--t1)",marginBottom:22}}>Nuevo ejercicio</h2>
      <div className="card" style={{padding:"24px 26px",display:"flex",flexDirection:"column",gap:16}}>
        <div className="grid-2col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <div className="field"><label>Tema</label><select className="input" value={form.tema} onChange={e=>f("tema",e.target.value)}>{TEMAS.map(t=><option key={t}>{t}</option>)}</select></div>
          <div className="field"><label>Tipo</label><select className="input" value={form.tipo} onChange={e=>f("tipo",e.target.value)}><option value="multiple">Opción múltiple</option><option value="vf">Verdadero/Falso</option><option value="argumento">Argumento libre</option></select></div>
        </div>
        <div className="field"><label>Habilidad</label><select className="input" value={form.habilidad} onChange={e=>f("habilidad",e.target.value)}>{HABILIDADES.map(h=><option key={h}>{h}</option>)}</select></div>
        <div className="field"><label>Enunciado</label><textarea className="input" value={form.enunciado} onChange={e=>f("enunciado",e.target.value)} rows={4} style={{resize:"vertical"}} placeholder="Escribe el enunciado…"/></div>
        {form.tipo==="multiple"&&<>
          <div><label style={{fontSize:13,fontWeight:500,color:"var(--t2)",display:"block",marginBottom:8}}>Opciones</label>{form.opciones.map((op,i)=><input key={i} className="input" value={op} placeholder={`Opción ${i+1}`} onChange={e=>{const o=[...form.opciones];o[i]=e.target.value;f("opciones",o);}} style={{marginBottom:8}}/>)}</div>
          <div className="field"><label>Respuesta correcta</label><select className="input" value={form.correcta} onChange={e=>f("correcta",e.target.value)}><option value="">Selecciona…</option>{form.opciones.map((op,i)=>op&&<option key={i} value={op}>{op}</option>)}</select></div>
        </>}
        {form.tipo==="vf"&&<div className="field"><label>Respuesta correcta</label><select className="input" value={form.correcta} onChange={e=>f("correcta",e.target.value)}><option value="">Selecciona…</option><option>Verdadero</option><option>Falso</option></select></div>}
        <div className="field"><label>Retroalimentación correcta</label><textarea className="input" value={form.retro_ok} onChange={e=>f("retro_ok",e.target.value)} rows={2} style={{resize:"vertical"}}/></div>
        <div className="field"><label>Retroalimentación incorrecta</label><textarea className="input" value={form.retro_fail} onChange={e=>f("retro_fail",e.target.value)} rows={2} style={{resize:"vertical"}}/></div>
        <div style={{display:"flex",gap:10}}><button className="btn btn-primary" onClick={guardar} disabled={!form.enunciado.trim()}>Guardar ejercicio</button><button className="btn btn-outline" onClick={()=>setModo("lista")}>Cancelar</button></div>
      </div>
    </div>
  );

  return (
    <div>
      {toast&&<Toast msg={toast} onDone={()=>setToast("")}/>}
      <div className="fade-up" style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div><h1 style={{fontFamily:"'Sora',sans-serif",fontSize:24,fontWeight:700,color:"var(--t1)",marginBottom:4}}>Gestión de ejercicios</h1><p style={{color:"var(--t3)",fontSize:14}}>{lista.length} ejercicios</p></div>
        <button className="btn btn-primary" onClick={()=>setModo("nuevo")}>+ Nuevo ejercicio</button>
      </div>
      <div style={{display:"grid",gap:10}}>
        {lista.map((ej,i)=>(
          <div key={ej.id} className="card fade-up" style={{padding:"16px 20px",animationDelay:`${i*.04}s`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
              <div style={{flex:1,minWidth:200}}>
                <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:9}}><Badge text={ej.tema} color={TEMA_BADGE[ej.tema]||"brand"}/><Badge text={TIPO_LABEL[ej.tipo]||ej.tipo} color={TIPO_BADGE[ej.tipo]||"gray"}/></div>
                <p style={{fontSize:13,color:"var(--t2)",lineHeight:1.5}}>{ej.enunciado.slice(0,120)}…</p>
              </div>
              <div style={{display:"flex",gap:8,flexShrink:0}}>
                <button className="btn btn-outline btn-sm">Editar</button>
                <button className="btn btn-danger btn-sm" onClick={()=>eliminar(ej.id)}>Eliminar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   ADMIN
══════════════════════════════════════════════════════ */
function AdminView() {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({nombre:"",usuario:"",email:"",contrasena:"",rol:"Estudiante"});
  const [toast, setToast] = useState("");
  const [buscar, setBuscar] = useState("");
  const f=(k,v)=>setForm(p=>({...p,[k]:v}));

  useEffect(()=>{ getUsuarios().then(u=>{ setUsers(u); setLoadingUsers(false); }); },[]);

  const toggle = async u => {
    const updated = await sbUpdate("usuarios", u.id, {activo:!u.activo});
    setUsers(prev=>prev.map(x=>x.id===u.id?{...x,activo:!x.activo}:x));
    setToast(`Usuario ${!u.activo?"habilitado":"deshabilitado"}`);
  };

  const crear = async () => {
    if (!form.nombre||!form.usuario||!form.email||!form.contrasena) return;
    try {
      const u = await registrarUsuario(form);
      setUsers(prev=>[...prev, u]);
      setModal(false); setForm({nombre:"",usuario:"",email:"",contrasena:"",rol:"Estudiante"});
      setToast("✓ Usuario creado");
    } catch(e) { setToast("⚠ "+e.message); }
  };

  const filtrados=users.filter(u=>u.nombre?.toLowerCase().includes(buscar.toLowerCase())||u.usuario?.toLowerCase().includes(buscar.toLowerCase()));
  const rc=ROL_COLORS;

  return (
    <div>
      {toast&&<Toast msg={toast} onDone={()=>setToast("")}/>}
      <div className="fade-up" style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div><h1 style={{fontFamily:"'Sora',sans-serif",fontSize:24,fontWeight:700,color:"var(--t1)",marginBottom:4}}>Gestión de usuarios</h1><p style={{color:"var(--t3)",fontSize:14}}>{users.length} usuarios registrados</p></div>
        <button className="btn btn-primary" onClick={()=>setModal(true)}>+ Nuevo usuario</button>
      </div>
      <div className="fade-up d1" style={{marginBottom:18}}>
        <input className="input" value={buscar} onChange={e=>setBuscar(e.target.value)} placeholder="🔍 Buscar por nombre o usuario…" style={{maxWidth:340}}/>
      </div>
      <div className="card fade-up d2" style={{overflow:"hidden"}}>
        {loadingUsers
          ?<Loader text="Cargando usuarios…"/>
          :filtrados.map((u,i)=>{
            const r=rc[u.rol]||rc.Estudiante;
            return (
              <div key={u.id} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 20px",borderBottom:i<filtrados.length-1?"1.5px solid var(--border)":"none",opacity:u.activo?1:.5}}>
                <Avatar nombre={u.nombre} size={38}/>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{fontSize:14,fontWeight:600,color:"var(--t1)"}}>{u.nombre}</p>
                  <p style={{fontSize:12,color:"var(--t3)"}}>@{u.usuario} · {u.email}</p>
                </div>
                <span className="badge hide-mobile" style={{background:r.bg,color:r.text,border:`1px solid ${r.border}`}}>{u.rol}</span>
                <button className="btn btn-outline btn-sm" onClick={()=>toggle(u)}>{u.activo?"Deshabilitar":"Habilitar"}</button>
              </div>
            );
          })}
        {!loadingUsers&&filtrados.length===0&&<EmptyState icon="🔍" title="Sin resultados" body="Ningún usuario coincide."/>}
      </div>

      {modal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} className="fade-in">
          <div className="card fade-up" style={{width:"100%",maxWidth:440,padding:"26px 26px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{fontFamily:"'Sora',sans-serif",fontSize:18,fontWeight:700,color:"var(--t1)"}}>Nuevo usuario</h3>
              <button onClick={()=>setModal(false)} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,color:"var(--t3)"}}>✕</button>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:13}}>
              <div className="field"><label>Nombre completo</label><input className="input" value={form.nombre} onChange={e=>f("nombre",e.target.value)} placeholder="Ej: María González"/></div>
              <div className="field"><label>Correo</label><input className="input" type="email" value={form.email} onChange={e=>f("email",e.target.value)} placeholder="correo@ejemplo.cu"/></div>
              <div className="field"><label>Usuario</label><input className="input" value={form.usuario} onChange={e=>f("usuario",e.target.value.toLowerCase().replace(/\s/g,"_"))} placeholder="sin_espacios"/></div>
              <div className="field"><label>Contraseña</label><input className="input" type="password" value={form.contrasena} onChange={e=>f("contrasena",e.target.value)} placeholder="Mínimo 6 caracteres"/></div>
              <div className="field"><label>Rol</label><select className="input" value={form.rol} onChange={e=>f("rol",e.target.value)}><option>Estudiante</option><option>Profesor</option><option>Administrador</option></select></div>
            </div>
            <div style={{display:"flex",gap:10,marginTop:20}}>
              <button className="btn btn-primary" onClick={crear} disabled={!form.nombre||!form.usuario||!form.contrasena}>Crear usuario</button>
              <button className="btn btn-outline" onClick={()=>setModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════════════════ */
export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [vista, setVista] = useState("ejercicios");
  const [intentos, setIntentos] = useState([]);
  const [cargandoIntentos, setCargandoIntentos] = useState(false);

  // Cargar intentos desde Supabase al hacer login
  useEffect(()=>{
    if (!usuario) return;
    setCargandoIntentos(true);
    getIntentos().then(data=>{ setIntentos(Array.isArray(data)?data:[]); setCargandoIntentos(false); });
  },[usuario]);

  const onLogin = u => {
    setUsuario(u);
    setVista(u.rol==="Administrador"?"admin":"ejercicios");
  };

  const onNuevoIntento = intento => {
    setIntentos(prev=>[...prev, intento]);
  };

  if (!usuario) return <AuthView onLogin={onLogin}/>;

  return (
    <Layout usuario={usuario} vista={vista} setVista={setVista} onLogout={()=>{ setUsuario(null); setIntentos([]); }}>
      {cargandoIntentos
        ? <Loader text="Cargando datos…"/>
        : <>
            {vista==="ejercicios"  && <EjerciciosView  usuario={usuario} intentos={intentos} onNuevoIntento={onNuevoIntento}/>}
            {vista==="progreso"    && <ProgresoView    usuario={usuario} intentos={intentos}/>}
            {vista==="seguimiento" && <SeguimientoView intentos={intentos}/>}
            {vista==="gestion"     && <GestionView/>}
            {vista==="admin"       && <AdminView/>}
          </>}
    </Layout>
  );
}
