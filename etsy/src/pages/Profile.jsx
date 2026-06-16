import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// ─── Global CSS ───────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:wght@700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'DM Sans', sans-serif; background: #f5f0eb; min-height: 100vh; }

@keyframes fadeUp  { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
@keyframes fadeIn  { from { opacity:0; } to { opacity:1; } }
@keyframes shake   { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }

.anim-up   { animation: fadeUp  0.45s cubic-bezier(.22,1,.36,1) both; }
.anim-in   { animation: fadeIn  0.25s ease both; }
.anim-shake{ animation: shake   0.4s ease; }

input { font-family: 'DM Sans', sans-serif; }
input:focus { outline: none; border-color: #c9a96e !important; box-shadow: 0 0 0 3px rgba(201,169,110,.15) !important; }
input::placeholder { color: #c5bfb7; }

.btn-primary {
  width:100%; padding:.82rem; border:none; border-radius:10px; cursor:pointer;
  font-family:'DM Sans',sans-serif; font-size:.97rem; font-weight:600;
  letter-spacing:.04em; transition:opacity .2s, transform .18s;
  background: linear-gradient(135deg,#c9a96e,#a07840); color:#fff;
}
.btn-primary:hover  { opacity:.88; transform:translateY(-1px); }
.btn-primary:active { transform:scale(.98); opacity:1; }

.btn-outline {
  background:transparent; border:1.5px solid #c9a96e; color:#a07840;
  border-radius:8px; padding:.38rem 1rem; font-family:'DM Sans',sans-serif;
  font-size:.82rem; font-weight:600; cursor:pointer; transition:.15s;
}
.btn-outline:hover { background:#c9a96e; color:#fff; }

.tab-btn {
  padding:.48rem 1.15rem; border-radius:8px; border:none;
  font-family:'DM Sans',sans-serif; font-size:.87rem; cursor:pointer; transition:.15s;
}
.tab-btn.on  { background:#1a1a1a; color:#fff; font-weight:600; }
.tab-btn.off { background:transparent; color:#888; }
.tab-btn.off:hover { background:#f0ece6; color:#333; }

.card {
  background:#fff; border-radius:18px; overflow:hidden;
  box-shadow:0 4px 30px rgba(0,0,0,.09);
}
.modal-bg {
  position:fixed; inset:0; background:rgba(0,0,0,.46);
  display:flex; align-items:center; justify-content:center;
  z-index:1000; padding:1rem; animation:fadeIn .2s ease both;
}

.user-row:hover td { background:#faf9f7; }
.stat-box {
  background:#faf9f7; border:1px solid #ede8e0; border-radius:12px;
  padding:1rem; text-align:center;
}
`;

// ─── Constants ────────────────────────────────────────────────────────────────
// Change these to your real admin credentials
const ADMIN_EMAIL = "admin@etsy.com";
const ADMIN_PASS  = "Admin@123";

const STORAGE_KEY = "etsy_users";
const LOG_KEY     = "etsy_logs";
const SESSION_KEY = "etsy_session";

const C = {
  gold:"#c9a96e", goldD:"#a07840",
  dark:"#1a1a1a", muted:"#888",
  bg:"#f5f0eb", border:"#ede8e0",
  white:"#fff", serif:"'Playfair Display',serif",
};

const STATUS_STYLE = {
  Delivered : { background:"#e8f5e9", color:"#2e7d32" },
  Shipped   : { background:"#e3f2fd", color:"#1565c0" },
  Processing: { background:"#fff3cd", color:"#856404" },
};

// ─── Storage helpers ──────────────────────────────────────────────────────────
const getUsers   = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; } };
const saveUsers  = u  => localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
const getLogs    = () => { try { return JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); } catch { return []; } };
const saveLogs   = l  => localStorage.setItem(LOG_KEY, JSON.stringify(l));
const getSession = () => { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); } catch { return null; } };
const saveSession= u  => sessionStorage.setItem(SESSION_KEY, JSON.stringify(u));
const clearSess  = () => sessionStorage.removeItem(SESSION_KEY);

function pushLog(user) {
  const logs = getLogs();
  logs.push({
    name: user.name, email: user.email, role: user.role,
    loginTime: new Date().toLocaleString(), ts: Date.now(),
  });
  saveLogs(logs);
}

// ─── Reusable Field ───────────────────────────────────────────────────────────
function Field({ label, type = "text", value, onChange, placeholder, error }) {
  return (
    <div style={{ marginBottom:"1.1rem" }}>
      <label style={{ display:"block", fontSize:".78rem", fontWeight:500, color:"#555", marginBottom:".35rem", textTransform:"uppercase", letterSpacing:".04em" }}>
        {label}
      </label>
      <input
        type={type} value={value} placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        style={{
          width:"100%", padding:".72rem 1rem",
          border:`1.5px solid ${error ? "#e74c3c" : "#e0dbd4"}`,
          borderRadius:10, fontSize:".93rem",
          background:"#faf9f7", color:C.dark,
          transition:"border .2s, box-shadow .2s",
        }}
      />
      {error && <p style={{ color:"#c0392b", fontSize:".75rem", marginTop:".3rem" }}>{error}</p>}
    </div>
  );
}

// ─── Auth Page (Login + Register) ─────────────────────────────────────────────
function AuthPage({ onSuccess }) {
  const [mode,  setMode]  = useState("login");
  const [form,  setForm]  = useState({ name:"", email:"", phone:"", password:"", confirm:"" });
  const [errs,  setErrs]  = useState({});
  const [shake, setShake] = useState(false);

  const set = k => v => setForm(f => ({ ...f, [k]: v }));

  const boom = () => { setShake(true); setTimeout(() => setShake(false), 420); };

  const handleRegister = () => {
    const e = {};
    if (!form.name.trim())                                    e.name     = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))      e.email    = "Valid email required";
    if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone))             e.phone    = "Valid phone number required";
    if (form.password.length < 6)                             e.password = "Minimum 6 characters";
    if (form.password !== form.confirm)                       e.confirm  = "Passwords do not match";
    if (Object.keys(e).length) { setErrs(e); boom(); return; }

    if (form.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      setErrs({ email:"This email is reserved." }); boom(); return;
    }
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === form.email.toLowerCase())) {
      setErrs({ email:"Email already registered" }); boom(); return;
    }

    const newUser = {
      name:     form.name.trim(),
      email:    form.email.trim().toLowerCase(),
      phone:    form.phone.trim(),
      password: form.password,
      role:     "user",
      avatar:   form.name.trim().split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2),
      location: "",
      joined:   new Date().toLocaleDateString("en-IN", { month:"short", year:"numeric" }),
      orders:   [],
    };
    users.push(newUser);
    saveUsers(users);
    pushLog(newUser);
    saveSession(newUser);
    onSuccess(newUser);
  };

  const handleLogin = () => {
    const e = {};
    if (!form.email)    e.email    = "Email required";
    if (!form.password) e.password = "Password required";
    if (Object.keys(e).length) { setErrs(e); boom(); return; }

    // Admin
    if (form.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && form.password === ADMIN_PASS) {
      const admin = { name:"Admin", email:ADMIN_EMAIL, role:"admin", avatar:"AD", joined:"—", orders:[] };
      pushLog(admin); saveSession(admin); onSuccess(admin); return;
    }

    const users = getUsers();
    const user  = users.find(u => u.email === form.email.toLowerCase() && u.password === form.password);
    if (!user) { setErrs({ password:"Invalid email or password" }); boom(); return; }

    pushLog(user); saveSession(user); onSuccess(user);
  };

  const switchMode = m => { setMode(m); setErrs({}); setForm({ name:"",email:"",phone:"",password:"",confirm:"" }); };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", padding:"2rem" }}>
      <div className={`card anim-up ${shake ? "anim-shake" : ""}`} style={{ width:"100%", maxWidth:440, padding:"2.8rem 2.4rem" }}>

        <div style={{ textAlign:"center", marginBottom:"1.8rem" }}>
          <h1 style={{ fontFamily:C.serif, fontSize:"2rem", color:C.dark }}>Etsy</h1>
          <p style={{ color:C.muted, fontSize:".88rem", marginTop:".3rem" }}>
            {mode === "login" ? "Sign in to your account" : "Create a new account"}
          </p>
        </div>

        {/* Toggle */}
        <div style={{ display:"flex", background:"#f5f0eb", borderRadius:10, padding:3, marginBottom:"1.8rem" }}>
          {["login","register"].map(m => (
            <button key={m} onClick={() => switchMode(m)} style={{
              flex:1, padding:".5rem", border:"none", borderRadius:8, cursor:"pointer",
              fontFamily:"'DM Sans',sans-serif", fontSize:".88rem",
              fontWeight: mode===m ? 600 : 400,
              background: mode===m ? C.white : "transparent",
              color:      mode===m ? C.dark  : C.muted,
              boxShadow:  mode===m ? "0 1px 4px rgba(0,0,0,.08)" : "none",
              transition:".15s",
            }}>
              {m === "login" ? "Sign In" : "Register"}
            </button>
          ))}
        </div>

        {mode === "register" && (
          <>
            <Field label="Full Name"    value={form.name}  onChange={set("name")}  placeholder="Your full name"    error={errs.name} />
            <Field label="Phone Number" value={form.phone} onChange={set("phone")} placeholder="+91 99999 99999"   error={errs.phone} />
          </>
        )}
        <Field label="Email Address"    type="email"    value={form.email}    onChange={set("email")}    placeholder="you@example.com"  error={errs.email} />
        <Field label="Password"         type="password" value={form.password} onChange={set("password")} placeholder="Min 6 characters" error={errs.password} />
        {mode === "register" && (
          <Field label="Confirm Password" type="password" value={form.confirm} onChange={set("confirm")} placeholder="Re-enter password" error={errs.confirm} />
        )}

        <button className="btn-primary" onClick={mode==="login" ? handleLogin : handleRegister} style={{ marginTop:".4rem" }}>
          {mode === "login" ? "Sign In →" : "Create Account →"}
        </button>

        <p style={{ textAlign:"center", fontSize:".78rem", color:C.muted, marginTop:"1.2rem" }}>
          {mode === "login" ? "New here? " : "Already have an account? "}
          <span onClick={() => switchMode(mode==="login"?"register":"login")}
            style={{ color:C.goldD, fontWeight:600, cursor:"pointer", textDecoration:"underline" }}>
            {mode === "login" ? "Create account" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
}

// ─── Admin Modal ──────────────────────────────────────────────────────────────
function AdminModal({ onClose }) {
  const logs  = getLogs();
  const users = getUsers();

  const TH = ({ children }) => (
    <th style={{ textAlign:"left", padding:".5rem .7rem", color:C.muted, fontWeight:500, fontSize:".72rem", textTransform:"uppercase", letterSpacing:".05em", borderBottom:`1px solid ${C.border}` }}>
      {children}
    </th>
  );
  const TD = ({ children, style }) => (
    <td style={{ padding:".7rem .7rem", borderBottom:"1px solid #f5f0eb", ...style }}>{children}</td>
  );

  return (
    <div className="modal-bg" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="card anim-up" style={{ width:"100%", maxWidth:720, maxHeight:"88vh", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"1.2rem 1.8rem", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span>👥</span>
            <span style={{ fontWeight:600, fontSize:"1rem" }}>All Users & Login Records</span>
            <span style={{ background:"#fff3cd", color:"#856404", fontSize:".7rem", fontWeight:600, padding:".15rem .6rem", borderRadius:20 }}>Admin Only</span>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:"1.2rem", cursor:"pointer", color:C.muted }}>✕</button>
        </div>

        <div style={{ overflowY:"auto", padding:"1.5rem 1.8rem" }}>
          {/* Stats */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:"1.8rem" }}>
            {[
              { n:users.length,                               l:"Registered Users" },
              { n:logs.length,                                l:"Total Logins" },
              { n:logs.filter(l=>l.role==="user").length,     l:"User Logins" },
              { n:logs.filter(l=>l.role==="admin").length,    l:"Admin Logins" },
            ].map(s => (
              <div className="stat-box" key={s.l}>
                <div style={{ fontSize:"1.6rem", fontWeight:700, color:C.dark }}>{s.n}</div>
                <div style={{ fontSize:".72rem", color:C.muted, marginTop:2 }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* Registered Users */}
          <h4 style={{ fontSize:".78rem", textTransform:"uppercase", letterSpacing:".06em", color:C.muted, marginBottom:".8rem" }}>Registered Users</h4>
          {users.length === 0 ? (
            <p style={{ color:C.muted, fontSize:".88rem", marginBottom:"1.5rem" }}>No users registered yet.</p>
          ) : (
            <table style={{ width:"100%", borderCollapse:"collapse", marginBottom:"2rem", fontSize:".84rem" }}>
              <thead><tr><TH>#</TH><TH>Name</TH><TH>Email</TH><TH>Phone</TH><TH>Location</TH><TH>Joined</TH></tr></thead>
              <tbody>
                {users.map((u,i) => (
                  <tr key={u.email} className="user-row">
                    <TD style={{ color:"#bbb" }}>{i+1}</TD>
                    <TD style={{ fontWeight:500 }}>{u.name}</TD>
                    <TD style={{ color:C.muted }}>{u.email}</TD>
                    <TD style={{ color:C.muted }}>{u.phone || "—"}</TD>
                    <TD style={{ color:C.muted }}>{u.location || "—"}</TD>
                    <TD style={{ color:C.muted }}>{u.joined}</TD>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Login History */}
          <h4 style={{ fontSize:".78rem", textTransform:"uppercase", letterSpacing:".06em", color:C.muted, marginBottom:".8rem" }}>Login History</h4>
          {logs.length === 0 ? (
            <p style={{ color:C.muted, fontSize:".88rem" }}>No login records yet.</p>
          ) : (
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:".84rem" }}>
              <thead><tr><TH>#</TH><TH>Name</TH><TH>Email</TH><TH>Role</TH><TH>Time</TH></tr></thead>
              <tbody>
                {[...logs].reverse().map((l,i) => (
                  <tr key={i} className="user-row">
                    <TD style={{ color:"#bbb" }}>{logs.length-i}</TD>
                    <TD style={{ fontWeight:500 }}>{l.name}</TD>
                    <TD style={{ color:C.muted }}>{l.email}</TD>
                    <TD>
                      <span style={{ background:l.role==="admin"?"#fff3cd":"#e8f5e9", color:l.role==="admin"?"#856404":"#2e7d32", fontSize:".7rem", fontWeight:600, padding:".15rem .6rem", borderRadius:20 }}>
                        {l.role}
                      </span>
                    </TD>
                    <TD style={{ color:C.muted, fontSize:".78rem" }}>{l.loginTime}</TD>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ user: initUser, onLogout }) {
  const [tab,       setTab]       = useState("profile");
  const [user,      setUser]      = useState(initUser);
  const [editing,   setEditing]   = useState(false);
  const [draft,     setDraft]     = useState({ name:initUser.name, phone:initUser.phone||"", location:initUser.location||"" });
  const [showAdmin, setShowAdmin] = useState(false);
  const isAdmin = user.role === "admin";

  const saveProfile = () => {
    if (!draft.name.trim()) return;
    const users = getUsers();
    const idx   = users.findIndex(u => u.email === user.email);
    if (idx !== -1) {
      const av = draft.name.trim().split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2);
      users[idx] = { ...users[idx], ...draft, avatar:av };
      saveUsers(users);
      const updated = { ...user, ...draft, avatar:av };
      setUser(updated); saveSession(updated);
    }
    setEditing(false);
  };

  const TABS = isAdmin ? ["profile","admin"] : ["profile","orders"];

  return (
    <div style={{ minHeight:"100vh", background:C.bg }}>
      {/* Navbar */}
      <nav style={{ background:C.dark, height:58, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 1.8rem", position:"sticky", top:0, zIndex:100 }}>
        <span style={{ fontFamily:C.serif, fontSize:"1.35rem", color:C.gold }}>Etsy</span>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:".82rem", color:"#aaa" }}>Hi, {user.name.split(" ")[0]}</span>
          {isAdmin && (
            <button className="btn-outline" onClick={() => setShowAdmin(true)} style={{ color:C.gold, borderColor:C.gold }}>
              👥 All Users
            </button>
          )}
          <button onClick={onLogout} style={{ background:"transparent", border:"1px solid #444", color:"#aaa", borderRadius:8, padding:".38rem .9rem", fontSize:".82rem", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", transition:".15s" }}>
            Logout
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg,#1a1a1a 0%,#2d2418 100%)", padding:"2.5rem 1.5rem 5rem" }}>
        <div style={{ maxWidth:860, margin:"0 auto", display:"flex", alignItems:"center", gap:"1.3rem" }}>
          <div style={{ width:68, height:68, borderRadius:"50%", background:C.gold, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.4rem", fontWeight:700, color:"#fff", flexShrink:0 }}>
            {user.avatar || "U"}
          </div>
          <div>
            <h2 style={{ fontFamily:C.serif, fontSize:"1.55rem", color:"#fff", marginBottom:4 }}>{user.name}</h2>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <span style={{ background:isAdmin?"#fff3cd":"#e8f5e9", color:isAdmin?"#856404":"#2e7d32", fontSize:".72rem", fontWeight:600, padding:".15rem .65rem", borderRadius:20 }}>
                {user.role}
              </span>
              <span style={{ color:"#777", fontSize:".8rem" }}>Member since {user.joined}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ maxWidth:860, margin:"-3rem auto 3rem", padding:"0 1.2rem" }}>
        <div className="card anim-up">
          {/* Tabs */}
          <div style={{ padding:"1.1rem 1.5rem", borderBottom:`1px solid ${C.border}`, display:"flex", gap:6 }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} className={`tab-btn ${tab===t?"on":"off"}`}>
                {t==="profile"?"👤 Profile" : t==="orders"?"📦 Orders" : "🛡 Admin"}
              </button>
            ))}
          </div>

          {/* Profile Tab */}
          {tab==="profile" && (
            <div style={{ padding:"2rem 1.8rem" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"1.5rem" }}>
                <h3 style={{ fontSize:"1rem", fontWeight:600 }}>Personal Information</h3>
                {!isAdmin && (
                  <button onClick={editing ? saveProfile : () => setEditing(true)} className="btn-outline">
                    {editing ? "💾 Save" : "✏ Edit"}
                  </button>
                )}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.2rem" }}>
                {[
                  { label:"Full Name",    key:"name",     editable:true },
                  { label:"Email",        val:user.email },
                  { label:"Phone",        key:"phone",    editable:true },
                  { label:"Location",     key:"location", editable:true },
                  { label:"Role",         val:user.role },
                  { label:"Member Since", val:user.joined },
                ].map(f => (
                  <div key={f.label}>
                    <label style={{ fontSize:".72rem", color:C.muted, fontWeight:500, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:".05em" }}>
                      {f.label}
                    </label>
                    {editing && f.editable ? (
                      <input value={draft[f.key]||""} onChange={e => setDraft(d=>({...d,[f.key]:e.target.value}))}
                        style={{ width:"100%", padding:".58rem .9rem", border:"1.5px solid #e0dbd4", borderRadius:9, fontSize:".9rem", background:"#faf9f7", color:C.dark }} />
                    ) : (
                      <div style={{ fontSize:".92rem", color:C.dark, fontWeight:500, padding:".3rem 0" }}>
                        {f.val || draft[f.key] || <span style={{ color:"#bbb" }}>—</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {tab==="orders" && (
            <div style={{ padding:"2rem 1.8rem" }}>
              <h3 style={{ fontSize:"1rem", fontWeight:600, marginBottom:"1.2rem" }}>Order History</h3>
              {(!user.orders || user.orders.length===0) ? (
                <div style={{ textAlign:"center", padding:"2.5rem", color:C.muted }}>
                  <div style={{ fontSize:"2.5rem", marginBottom:".5rem" }}>📦</div>
                  <p>No orders placed yet.</p>
                </div>
              ) : user.orders.map(o => (
                <div key={o.id} style={{ borderBottom:"1px solid #f0ece6", padding:".9rem 0", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <div style={{ fontWeight:600, fontSize:".92rem", marginBottom:3 }}>{o.item}</div>
                    <div style={{ fontSize:".78rem", color:C.muted }}>{o.id} · {o.date}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontWeight:700, color:C.goldD, fontSize:".93rem" }}>{o.amount}</div>
                    <span style={{ ...STATUS_STYLE[o.status], fontSize:".7rem", fontWeight:600, padding:".15rem .6rem", borderRadius:20, display:"inline-block", marginTop:4 }}>
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Admin Tab */}
          {tab==="admin" && isAdmin && (
            <div style={{ padding:"2rem 1.8rem" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.4rem" }}>
                <h3 style={{ fontSize:"1rem", fontWeight:600 }}>User Overview</h3>
                <button className="btn-outline" onClick={() => setShowAdmin(true)}>Full Details →</button>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:"1.8rem" }}>
                {[
                  { n:getUsers().length,                            l:"Registered" },
                  { n:getLogs().filter(l=>l.role==="user").length,  l:"User Logins" },
                  { n:getLogs().filter(l=>l.role==="admin").length, l:"Admin Logins" },
                ].map(s => (
                  <div className="stat-box" key={s.l}>
                    <div style={{ fontSize:"1.6rem", fontWeight:700, color:C.dark }}>{s.n}</div>
                    <div style={{ fontSize:".72rem", color:C.muted, marginTop:2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <h4 style={{ fontSize:".75rem", textTransform:"uppercase", letterSpacing:".06em", color:C.muted, marginBottom:".8rem" }}>Recently Registered</h4>
              {getUsers().slice(-5).reverse().map(u => (
                <div key={u.email} style={{ display:"flex", alignItems:"center", gap:12, padding:".75rem 0", borderBottom:`1px solid ${C.border}` }}>
                  <div style={{ width:36, height:36, borderRadius:"50%", background:"#e8f5e9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".75rem", fontWeight:700, color:"#2e7d32", flexShrink:0 }}>
                    {u.avatar}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:500, fontSize:".88rem" }}>{u.name}</div>
                    <div style={{ fontSize:".75rem", color:C.muted }}>{u.email}</div>
                  </div>
                  <div style={{ fontSize:".75rem", color:C.muted }}>{u.joined}</div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {showAdmin && <AdminModal onClose={() => setShowAdmin(false)} />}
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function Profile() {
  const [currentUser, setCurrentUser] = useState(() => getSession());
  const navigate = useNavigate();

  useEffect(() => {
    const id = "etsy-css";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id; s.textContent = GLOBAL_CSS;
      document.head.appendChild(s);
    }
    return () => { const el = document.getElementById(id); if (el) el.remove(); };
  }, []);

  const handleSuccess = user => {
    setCurrentUser(user);
    localStorage.setItem("isLoggedIn", "true");
    navigate("/");
  };
  
  const handleLogout  = ()   => { 
    clearSess(); 
    setCurrentUser(null); 
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  if (!currentUser) return <AuthPage onSuccess={handleSuccess} />;
  return <Dashboard user={currentUser} onLogout={handleLogout} />;
}