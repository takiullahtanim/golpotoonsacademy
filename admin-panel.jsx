import { useState, useEffect, useCallback } from "react";

// ──────────────────────────────────────────────
// DEFAULT COURSES (first load থেকে)
// ──────────────────────────────────────────────
const DEFAULT_COURSES = [
  { id: 1, title: "2D ও 2.5D অ্যানিমেশন মাস্টার কোর্স", price: 2499, originalPrice: 4999, category: "Animation", level: "Beginner to Advanced", videos: 170, badge: "BESTSELLER", active: true, description: "Cartoon Animator 5 দিয়ে প্রফেশনাল 2D ও 2.5D অ্যানিমেশন শিখুন।" },
  { id: 2, title: "কার্টুন অ্যানিমেটর ৫ অ্যাডভান্স কোর্স", price: 1999, originalPrice: 3999, category: "Animation", level: "Intermediate", videos: 100, badge: "HOT", active: true, description: "Cartoon Animator 5-এর সব অ্যাডভান্স ফিচার শিখুন।" },
  { id: 3, title: "Freepik, Vecteezy & Adobe Stock কন্ট্রিবিউটর কোর্স", price: 1499, originalPrice: 2999, category: "Freelancing", level: "Beginner", videos: 60, badge: "NEW", active: true, description: "স্টক মার্কেটপ্লেসে কন্ট্রিবিউট করে আয় করুন।" },
];

const ADMIN_PASSWORD = "golpo2024";

// ──────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────
function fmt(date) {
  if (!date) return "—";
  const d = new Date(date);
  return d.toLocaleDateString("bn-BD", { day: "2-digit", month: "short", year: "numeric" }) +
    " " + d.toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" });
}

function Badge({ children, color = "#e94560", bg }) {
  return (
    <span style={{
      background: bg || color + "22", color,
      fontSize: 11, fontWeight: 700, padding: "3px 10px",
      borderRadius: 20, letterSpacing: 0.5, whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

const statusConfig = {
  pending:   { label: "Pending",   color: "#f59e0b" },
  confirmed: { label: "Confirmed", color: "#22c55e" },
  rejected:  { label: "Rejected",  color: "#ef4444" },
};

// ──────────────────────────────────────────────
// STAT CARD
// ──────────────────────────────────────────────
function StatCard({ icon, label, value, sub, color }) {
  return (
    <div style={{
      background: "#0f172a", borderRadius: 16, padding: "22px 24px",
      border: "1px solid #1e293b", display: "flex", alignItems: "center", gap: 18,
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: color + "22", display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: 24, flexShrink: 0,
      }}>{icon}</div>
      <div>
        <div style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginBottom: 4, letterSpacing: 0.5 }}>{label}</div>
        <div style={{ color: "#f1f5f9", fontSize: 28, fontWeight: 900, lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ color: color, fontSize: 12, marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// COURSE FORM MODAL
// ──────────────────────────────────────────────
function CourseModal({ course, onSave, onClose }) {
  const blank = { id: null, title: "", price: "", originalPrice: "", category: "Animation", level: "Beginner", videos: "", badge: "", active: true, description: "" };
  const [form, setForm] = useState(course ? { ...course } : blank);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.title && form.price && form.originalPrice;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
    }}>
      <div style={{
        background: "#0f172a", border: "1px solid #1e293b", borderRadius: 20,
        width: "100%", maxWidth: 560, maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 25px 80px rgba(233,69,96,0.25)",
      }}>
        <div style={{
          padding: "22px 28px", borderBottom: "1px solid #1e293b",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ color: "#e94560", fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 2 }}>
              {course ? "COURSE EDIT" : "NEW COURSE"}
            </div>
            <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 17 }}>
              {course ? "কোর্স আপডেট করুন" : "নতুন কোর্স যোগ করুন"}
            </div>
          </div>
          <button onClick={onClose} style={{
            background: "#1e293b", border: "none", borderRadius: 8,
            width: 34, height: 34, color: "#94a3b8", cursor: "pointer", fontSize: 18,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>×</button>
        </div>

        <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 18 }}>
          <Field label="কোর্সের নাম *" value={form.title} onChange={v => set("title", v)} placeholder="কোর্সের নাম লিখুন" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Field label="মূল্য (৳) *" value={form.price} onChange={v => set("price", v)} placeholder="2499" type="number" />
            <Field label="আসল মূল্য (৳) *" value={form.originalPrice} onChange={v => set("originalPrice", v)} placeholder="4999" type="number" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div>
              <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>ক্যাটাগরি</label>
              <select value={form.category} onChange={e => set("category", e.target.value)} style={selectStyle}>
                <option>Animation</option><option>Freelancing</option><option>Design</option><option>Other</option>
              </select>
            </div>
            <div>
              <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>লেভেল</label>
              <select value={form.level} onChange={e => set("level", e.target.value)} style={selectStyle}>
                <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                <option>Beginner to Advanced</option>
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Field label="মোট ভিডিও" value={form.videos} onChange={v => set("videos", v)} placeholder="170" type="number" />
            <Field label="ব্যাজ (ঐচ্ছিক)" value={form.badge} onChange={v => set("badge", v)} placeholder="BESTSELLER / HOT / NEW" />
          </div>

          <div>
            <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>বিবরণ</label>
            <textarea value={form.description} onChange={e => set("description", e.target.value)}
              placeholder="কোর্সের সংক্ষিপ্ত বিবরণ..." rows={3}
              style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }} />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 44, height: 24, borderRadius: 12, cursor: "pointer",
              background: form.active ? "#22c55e" : "#334155",
              position: "relative", transition: "background 0.2s",
            }} onClick={() => set("active", !form.active)}>
              <div style={{
                position: "absolute", top: 3, left: form.active ? 22 : 3,
                width: 18, height: 18, borderRadius: "50%", background: "#fff",
                transition: "left 0.2s",
              }} />
            </div>
            <span style={{ color: form.active ? "#22c55e" : "#64748b", fontSize: 14, fontWeight: 600 }}>
              {form.active ? "কোর্স সক্রিয়" : "কোর্স নিষ্ক্রিয়"}
            </span>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button onClick={onClose} style={{
              flex: 1, background: "#1e293b", color: "#94a3b8", border: "1px solid #334155",
              borderRadius: 12, padding: "13px", fontWeight: 600, cursor: "pointer", fontSize: 14,
            }}>বাতিল</button>
            <button onClick={() => valid && onSave({ ...form, price: +form.price, originalPrice: +form.originalPrice, videos: +form.videos || 0 })}
              style={{
                flex: 2, background: valid ? "linear-gradient(135deg,#e94560,#c2185b)" : "#1e293b",
                color: valid ? "#fff" : "#475569", border: "none", borderRadius: 12,
                padding: "13px", fontWeight: 700, cursor: valid ? "pointer" : "default", fontSize: 15,
              }}>
              {course ? "✓ আপডেট করুন" : "+ কোর্স যোগ করুন"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", background: "#1e293b", border: "1px solid #334155",
  borderRadius: 10, padding: "11px 14px", color: "#f1f5f9",
  fontSize: 14, outline: "none", boxSizing: "border-box",
};
const selectStyle = {
  ...inputStyle, cursor: "pointer", appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
};

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={inputStyle} />
    </div>
  );
}

// ──────────────────────────────────────────────
// MAIN ADMIN PANEL
// ──────────────────────────────────────────────
export default function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwErr, setPwErr] = useState(false);

  const [tab, setTab] = useState("dashboard");
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const [courseModal, setCourseModal] = useState(null); // null | "new" | courseObj
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [enrollFilter, setEnrollFilter] = useState("all");
  const [search, setSearch] = useState("");

  // ── LOAD ──
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [eRes, cRes] = await Promise.allSettled([
        window.storage.get("gta:enrollments", true),
        window.storage.get("gta:courses", true),
      ]);
      if (eRes.status === "fulfilled" && eRes.value) {
        setEnrollments(JSON.parse(eRes.value.value));
      }
      if (cRes.status === "fulfilled" && cRes.value) {
        setCourses(JSON.parse(cRes.value.value));
      } else {
        // first time — seed defaults
        await window.storage.set("gta:courses", JSON.stringify(DEFAULT_COURSES), true);
        setCourses(DEFAULT_COURSES);
      }
    } catch (e) {
      setCourses(DEFAULT_COURSES);
    }
    setLoading(false);
  }, []);

  useEffect(() => { if (authed) loadData(); }, [authed, loadData]);

  // Auto-refresh every 30s
  useEffect(() => {
    if (!authed) return;
    const t = setInterval(loadData, 30000);
    return () => clearInterval(t);
  }, [authed, loadData]);

  const showToast = (msg, color = "#22c55e") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  };

  // ── ENROLLMENT STATUS UPDATE ──
  const updateStatus = async (id, status) => {
    const updated = enrollments.map(e => e.id === id ? { ...e, status } : e);
    setEnrollments(updated);
    await window.storage.set("gta:enrollments", JSON.stringify(updated), true);
    showToast(`স্ট্যাটাস "${statusConfig[status].label}" করা হয়েছে`);
  };

  const deleteEnrollment = async (id) => {
    const updated = enrollments.filter(e => e.id !== id);
    setEnrollments(updated);
    await window.storage.set("gta:enrollments", JSON.stringify(updated), true);
    showToast("এনরোলমেন্ট মুছে ফেলা হয়েছে", "#ef4444");
  };

  // ── COURSE SAVE ──
  const saveCourse = async (form) => {
    let updated;
    if (form.id) {
      updated = courses.map(c => c.id === form.id ? form : c);
      showToast("কোর্স আপডেট হয়েছে ✓");
    } else {
      const newC = { ...form, id: Date.now() };
      updated = [...courses, newC];
      showToast("নতুন কোর্স যোগ হয়েছে ✓");
    }
    setCourses(updated);
    await window.storage.set("gta:courses", JSON.stringify(updated), true);
    setCourseModal(null);
  };

  const deleteCourse = async (id) => {
    const updated = courses.filter(c => c.id !== id);
    setCourses(updated);
    await window.storage.set("gta:courses", JSON.stringify(updated), true);
    setDeleteConfirm(null);
    showToast("কোর্স মুছে ফেলা হয়েছে", "#ef4444");
  };

  // ── STATS ──
  const confirmed = enrollments.filter(e => e.status === "confirmed");
  const pending = enrollments.filter(e => e.status === "pending");
  const totalRevenue = confirmed.reduce((s, e) => s + (e.coursePrice || 0), 0);
  const today = enrollments.filter(e => {
    const d = new Date(e.enrolledAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });

  // ── FILTERED ENROLLMENTS ──
  const filtered = enrollments.filter(e => {
    const matchStatus = enrollFilter === "all" || e.status === enrollFilter;
    const matchSearch = !search || [e.name, e.email, e.phone, e.courseTitle].some(v => v?.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });

  // ── LOGIN SCREEN ──
  if (!authed) {
    return (
      <div style={{
        minHeight: "100vh", background: "linear-gradient(135deg,#020817,#0d1b3e)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
        fontFamily: "'Segoe UI','Hind Siliguri',Arial,sans-serif",
      }}>
        <div style={{
          background: "#0f172a", borderRadius: 24, border: "1px solid #1e293b",
          padding: "48px 40px", width: "100%", maxWidth: 400,
          boxShadow: "0 25px 80px rgba(233,69,96,0.2)", textAlign: "center",
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: "linear-gradient(135deg,#e94560,#c2185b)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 32, margin: "0 auto 20px",
            boxShadow: "0 8px 30px rgba(233,69,96,0.4)",
          }}>🎬</div>
          <div style={{ color: "#e94560", fontSize: 11, fontWeight: 700, letterSpacing: 3, marginBottom: 6 }}>ADMIN PANEL</div>
          <h1 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Golpo Toons Academy</h1>
          <p style={{ color: "#475569", fontSize: 14, marginBottom: 36 }}>অ্যাডমিন পাসওয়ার্ড দিন</p>

          <div style={{ position: "relative", marginBottom: 16 }}>
            <input
              type="password" placeholder="পাসওয়ার্ড"
              value={pw}
              onChange={e => { setPw(e.target.value); setPwErr(false); }}
              onKeyDown={e => { if (e.key === "Enter") { if (pw === ADMIN_PASSWORD) { setAuthed(true); } else setPwErr(true); } }}
              style={{
                ...inputStyle,
                textAlign: "center", fontSize: 16, letterSpacing: 4,
                border: `1px solid ${pwErr ? "#ef4444" : "#334155"}`,
              }}
            />
          </div>
          {pwErr && <div style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>❌ পাসওয়ার্ড ভুল হয়েছে</div>}
          <button onClick={() => { if (pw === ADMIN_PASSWORD) setAuthed(true); else setPwErr(true); }} style={{
            width: "100%", background: "linear-gradient(135deg,#e94560,#c2185b)",
            color: "#fff", border: "none", borderRadius: 12,
            padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: 16,
            boxShadow: "0 8px 24px rgba(233,69,96,0.4)",
          }}>লগইন করুন →</button>
          <div style={{ color: "#334155", fontSize: 12, marginTop: 20 }}>Default password: golpo2024</div>
        </div>
      </div>
    );
  }

  // ── MAIN UI ──
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "enrollments", label: "Enrollments", icon: "🎓" },
    { id: "courses", label: "Courses", icon: "📚" },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#020817",
      fontFamily: "'Segoe UI','Hind Siliguri',Arial,sans-serif",
      display: "flex",
    }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #e94560; border-radius: 3px; }
        input:focus, textarea:focus, select:focus { border-color: #e94560 !important; }
        @keyframes slideIn { from { transform: translateX(120px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        table { border-collapse: collapse; width: 100%; }
        th, td { text-align: left; }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 99999,
          background: toast.color, color: "#fff", borderRadius: 12,
          padding: "13px 22px", fontWeight: 700, fontSize: 14,
          boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
          animation: "slideIn 0.3s ease",
        }}>{toast.msg}</div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9998,
          background: "rgba(0,0,0,0.8)", display: "flex",
          alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            background: "#0f172a", border: "1px solid #ef444444",
            borderRadius: 20, padding: 36, maxWidth: 360, textAlign: "center",
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
            <h3 style={{ color: "#f1f5f9", marginBottom: 10 }}>নিশ্চিত করুন</h3>
            <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 28 }}>
              {deleteConfirm.type === "course" ? `"${deleteConfirm.title}" কোর্স মুছে ফেলবেন?` : "এই এনরোলমেন্ট মুছে ফেলবেন?"}
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{
                flex: 1, background: "#1e293b", color: "#94a3b8",
                border: "none", borderRadius: 10, padding: "12px", cursor: "pointer", fontWeight: 600,
              }}>বাতিল</button>
              <button onClick={() => deleteConfirm.type === "course" ? deleteCourse(deleteConfirm.id) : deleteEnrollment(deleteConfirm.id)} style={{
                flex: 1, background: "#ef4444", color: "#fff",
                border: "none", borderRadius: 10, padding: "12px", cursor: "pointer", fontWeight: 700,
              }}>হ্যাঁ, মুছুন</button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={{
        width: 220, background: "#0a0f1e", borderRight: "1px solid #1e293b",
        display: "flex", flexDirection: "column", position: "fixed",
        top: 0, left: 0, bottom: 0, zIndex: 100,
      }}>
        <div style={{ padding: "28px 20px 24px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: "linear-gradient(135deg,#e94560,#c2185b)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
            }}>🎬</div>
            <div>
              <div style={{ color: "#f1f5f9", fontWeight: 800, fontSize: 13, lineHeight: 1.2 }}>Golpo Toons</div>
              <div style={{ color: "#e94560", fontSize: 10, letterSpacing: 1.5, fontWeight: 700 }}>ADMIN PANEL</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "11px 14px", borderRadius: 10, marginBottom: 4,
              background: tab === t.id ? "rgba(233,69,96,0.15)" : "transparent",
              border: tab === t.id ? "1px solid rgba(233,69,96,0.3)" : "1px solid transparent",
              color: tab === t.id ? "#e94560" : "#64748b",
              cursor: "pointer", fontWeight: tab === t.id ? 700 : 500,
              fontSize: 14, textAlign: "left", transition: "all 0.2s",
            }}>
              <span style={{ fontSize: 18 }}>{t.icon}</span>
              {t.label}
              {t.id === "enrollments" && pending.length > 0 && (
                <span style={{
                  marginLeft: "auto", background: "#ef4444", color: "#fff",
                  borderRadius: 20, fontSize: 11, fontWeight: 700,
                  padding: "1px 7px", minWidth: 20, textAlign: "center",
                }}>{pending.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 12px", borderTop: "1px solid #1e293b" }}>
          <button onClick={loadData} style={{
            width: "100%", background: "#1e293b", color: "#94a3b8",
            border: "none", borderRadius: 10, padding: "10px",
            cursor: "pointer", fontSize: 13, fontWeight: 600, marginBottom: 8,
          }}>🔄 রিফ্রেশ</button>
          <button onClick={() => setAuthed(false)} style={{
            width: "100%", background: "rgba(239,68,68,0.15)", color: "#ef4444",
            border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10,
            padding: "10px", cursor: "pointer", fontSize: 13, fontWeight: 600,
          }}>🚪 লগআউট</button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: 220, flex: 1, padding: "32px 28px", minHeight: "100vh" }}>

        {/* ─── DASHBOARD ─── */}
        {tab === "dashboard" && (
          <div>
            <div style={{ marginBottom: 28 }}>
              <h1 style={{ color: "#f1f5f9", fontSize: 24, fontWeight: 800 }}>Dashboard</h1>
              <p style={{ color: "#475569", fontSize: 14 }}>Golpo Toons Academy-র সামগ্রিক অবস্থা</p>
            </div>

            {loading ? <Loader /> : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
                  <StatCard icon="🎓" label="মোট এনরোলমেন্ট" value={enrollments.length} sub={`আজ +${today.length}`} color="#e94560" />
                  <StatCard icon="✅" label="কনফার্মড" value={confirmed.length} sub="পেমেন্ট নিশ্চিত" color="#22c55e" />
                  <StatCard icon="⏳" label="পেন্ডিং" value={pending.length} sub="রিভিউ বাকি" color="#f59e0b" />
                  <StatCard icon="💰" label="মোট আয় (৳)" value={totalRevenue.toLocaleString("bn-BD")} sub="কনফার্মড থেকে" color="#a855f7" />
                  <StatCard icon="📚" label="সক্রিয় কোর্স" value={courses.filter(c => c.active !== false).length} sub={`মোট ${courses.length}টি`} color="#06b6d4" />
                </div>

                {/* Recent Enrollments */}
                <div style={{
                  background: "#0f172a", borderRadius: 16, border: "1px solid #1e293b", overflow: "hidden",
                }}>
                  <div style={{
                    padding: "18px 24px", borderBottom: "1px solid #1e293b",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>সাম্প্রতিক এনরোলমেন্ট</h3>
                    <button onClick={() => setTab("enrollments")} style={{
                      color: "#e94560", background: "none", border: "none",
                      cursor: "pointer", fontSize: 13, fontWeight: 600,
                    }}>সব দেখুন →</button>
                  </div>
                  {enrollments.length === 0 ? (
                    <Empty text="এখনো কোনো এনরোলমেন্ট নেই" />
                  ) : (
                    <div style={{ overflowX: "auto" }}>
                      <table>
                        <thead>
                          <tr style={{ background: "#1e293b" }}>
                            {["নাম", "কোর্স", "মূল্য", "পেমেন্ট", "তারিখ", "স্ট্যাটাস"].map(h => (
                              <th key={h} style={{ padding: "10px 16px", color: "#64748b", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {enrollments.slice(0, 8).map((e, i) => (
                            <tr key={e.id} style={{ borderBottom: "1px solid #1e293b", background: i % 2 === 0 ? "transparent" : "#0a0f1e" }}>
                              <td style={{ padding: "12px 16px" }}>
                                <div style={{ color: "#f1f5f9", fontWeight: 600, fontSize: 14 }}>{e.name}</div>
                                <div style={{ color: "#475569", fontSize: 12 }}>{e.phone}</div>
                              </td>
                              <td style={{ padding: "12px 16px", color: "#94a3b8", fontSize: 13, maxWidth: 160 }}>
                                <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.courseTitle}</div>
                              </td>
                              <td style={{ padding: "12px 16px", color: "#22c55e", fontWeight: 700 }}>৳{e.coursePrice?.toLocaleString()}</td>
                              <td style={{ padding: "12px 16px" }}><Badge color="#06b6d4">{e.payment}</Badge></td>
                              <td style={{ padding: "12px 16px", color: "#475569", fontSize: 12 }}>{fmt(e.enrolledAt)}</td>
                              <td style={{ padding: "12px 16px" }}>
                                <Badge color={statusConfig[e.status || "pending"].color}>
                                  {statusConfig[e.status || "pending"].label}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* ─── ENROLLMENTS ─── */}
        {tab === "enrollments" && (
          <div>
            <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h1 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800 }}>এনরোলমেন্ট</h1>
                <p style={{ color: "#475569", fontSize: 14 }}>মোট {enrollments.length}টি এনরোলমেন্ট</p>
              </div>
              <button onClick={loadData} style={{
                background: "#1e293b", color: "#94a3b8", border: "1px solid #334155",
                borderRadius: 10, padding: "10px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600,
              }}>🔄 রিফ্রেশ</button>
            </div>

            {/* Filters */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              <input placeholder="নাম / ফোন / ইমেইল / কোর্স দিয়ে খুঁজুন..."
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ ...inputStyle, flex: 1, minWidth: 220, maxWidth: 360 }} />
              <div style={{ display: "flex", gap: 8 }}>
                {["all", "pending", "confirmed", "rejected"].map(s => (
                  <button key={s} onClick={() => setEnrollFilter(s)} style={{
                    padding: "10px 16px", borderRadius: 10, cursor: "pointer", fontSize: 13,
                    fontWeight: 600, border: "none", transition: "all 0.2s",
                    background: enrollFilter === s ? "#e94560" : "#1e293b",
                    color: enrollFilter === s ? "#fff" : "#64748b",
                  }}>
                    {s === "all" ? "সব" : statusConfig[s].label}
                    {s !== "all" && (
                      <span style={{ marginLeft: 6, opacity: 0.8 }}>
                        ({enrollments.filter(e => e.status === s).length})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {loading ? <Loader /> : filtered.length === 0 ? <Empty text="কোনো এনরোলমেন্ট পাওয়া যায়নি" /> : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {filtered.map(e => (
                  <div key={e.id} style={{
                    background: "#0f172a", borderRadius: 14, border: "1px solid #1e293b",
                    padding: "18px 22px",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: 12,
                          background: "linear-gradient(135deg,#e94560,#a855f7)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: "#fff", fontWeight: 800, fontSize: 16, flexShrink: 0,
                        }}>{e.name?.[0]?.toUpperCase() || "?"}</div>
                        <div>
                          <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{e.name}</div>
                          <div style={{ color: "#64748b", fontSize: 13 }}>{e.email} • {e.phone}</div>
                          <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 4 }}>{e.courseTitle}</div>
                          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
                            <Badge color="#22c55e">৳{e.coursePrice?.toLocaleString()}</Badge>
                            <Badge color="#06b6d4">{e.payment?.toUpperCase()}</Badge>
                            <span style={{ color: "#475569", fontSize: 12 }}>TXN: {e.txnId}</span>
                            <span style={{ color: "#334155", fontSize: 12 }}>{fmt(e.enrolledAt)}</span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                        <Badge color={statusConfig[e.status || "pending"].color}>
                          {statusConfig[e.status || "pending"].label}
                        </Badge>
                        {e.status !== "confirmed" && (
                          <button onClick={() => updateStatus(e.id, "confirmed")} style={{
                            background: "#22c55e22", color: "#22c55e", border: "1px solid #22c55e44",
                            borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 700,
                          }}>✓ কনফার্ম</button>
                        )}
                        {e.status !== "rejected" && (
                          <button onClick={() => updateStatus(e.id, "rejected")} style={{
                            background: "#ef444422", color: "#ef4444", border: "1px solid #ef444444",
                            borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 700,
                          }}>✗ রিজেক্ট</button>
                        )}
                        {e.status !== "pending" && (
                          <button onClick={() => updateStatus(e.id, "pending")} style={{
                            background: "#f59e0b22", color: "#f59e0b", border: "1px solid #f59e0b44",
                            borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 700,
                          }}>⏳ Pending</button>
                        )}
                        <button onClick={() => setDeleteConfirm({ id: e.id, type: "enrollment" })} style={{
                          background: "#1e293b", color: "#475569", border: "none",
                          borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 14,
                        }}>🗑</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── COURSES ─── */}
        {tab === "courses" && (
          <div>
            <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h1 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800 }}>কোর্স ম্যানেজমেন্ট</h1>
                <p style={{ color: "#475569", fontSize: 14 }}>মোট {courses.length}টি কোর্স</p>
              </div>
              <button onClick={() => setCourseModal("new")} style={{
                background: "linear-gradient(135deg,#e94560,#c2185b)",
                color: "#fff", border: "none", borderRadius: 12,
                padding: "12px 22px", fontWeight: 700, cursor: "pointer", fontSize: 14,
                boxShadow: "0 4px 16px rgba(233,69,96,0.4)",
              }}>+ নতুন কোর্স যোগ করুন</button>
            </div>

            {loading ? <Loader /> : courses.length === 0 ? <Empty text="কোনো কোর্স নেই। নতুন কোর্স যোগ করুন।" /> : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 18 }}>
                {courses.map(c => {
                  const courseEnrolls = enrollments.filter(e => e.courseId === c.id);
                  const discount = Math.round((1 - c.price / c.originalPrice) * 100);
                  return (
                    <div key={c.id} style={{
                      background: "#0f172a", borderRadius: 16,
                      border: `1px solid ${c.active === false ? "#334155" : "#1e293b"}`,
                      overflow: "hidden", opacity: c.active === false ? 0.65 : 1,
                    }}>
                      <div style={{
                        background: "linear-gradient(135deg,#1e293b,#0f172a)",
                        padding: "18px 20px", borderBottom: "1px solid #1e293b",
                        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                      }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                            {c.badge && <Badge color="#f59e0b">{c.badge}</Badge>}
                            <Badge color="#06b6d4">{c.category}</Badge>
                            {c.active === false && <Badge color="#ef4444">নিষ্ক্রিয়</Badge>}
                          </div>
                          <h3 style={{ color: "#f1f5f9", fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{c.title}</h3>
                        </div>
                      </div>

                      <div style={{ padding: "16px 20px" }}>
                        <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6, marginBottom: 14, minHeight: 40 }}>{c.description}</p>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
                          {[
                            { label: "মূল্য", val: `৳${c.price?.toLocaleString()}`, color: "#22c55e" },
                            { label: "ছাড়", val: `${discount}%`, color: "#f59e0b" },
                            { label: "এনরোল", val: courseEnrolls.length, color: "#a855f7" },
                          ].map(({ label, val, color }) => (
                            <div key={label} style={{
                              background: "#1e293b", borderRadius: 10, padding: "10px 12px", textAlign: "center",
                            }}>
                              <div style={{ color, fontWeight: 800, fontSize: 16 }}>{val}</div>
                              <div style={{ color: "#475569", fontSize: 11, marginTop: 2 }}>{label}</div>
                            </div>
                          ))}
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                          <button onClick={() => setCourseModal(c)} style={{
                            background: "rgba(233,69,96,0.15)", color: "#e94560",
                            border: "1px solid rgba(233,69,96,0.3)", borderRadius: 10,
                            padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 13,
                          }}>✏️ এডিট করুন</button>
                          <button onClick={() => setDeleteConfirm({ id: c.id, type: "course", title: c.title })} style={{
                            background: "rgba(239,68,68,0.1)", color: "#ef4444",
                            border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10,
                            padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 13,
                          }}>🗑️ মুছুন</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Course Modal */}
      {courseModal && (
        <CourseModal
          course={courseModal === "new" ? null : courseModal}
          onSave={saveCourse}
          onClose={() => setCourseModal(null)}
        />
      )}
    </div>
  );
}

function Loader() {
  return (
    <div style={{ textAlign: "center", padding: "60px 0" }}>
      <div style={{
        width: 40, height: 40, borderRadius: "50%",
        border: "3px solid #1e293b", borderTopColor: "#e94560",
        animation: "spin 0.8s linear infinite", margin: "0 auto 16px",
      }} />
      <div style={{ color: "#475569" }}>লোড হচ্ছে...</div>
    </div>
  );
}

function Empty({ text }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 0" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
      <div style={{ color: "#475569", fontSize: 15 }}>{text}</div>
    </div>
  );
}
