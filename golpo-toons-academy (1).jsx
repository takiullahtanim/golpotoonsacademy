import { useState, useEffect, useRef } from "react";

// ✅ এখানে তোমার আসল লিংক বসাও
const SOCIAL_LINKS = {
  youtube: "https://www.youtube.com/@%E0%A6%97%E0%A6%B2%E0%A7%8D%E0%A6%AA_%E0%A6%B8%E0%A6%BE%E0%A6%97%E0%A6%B0",
  facebook: "https://www.facebook.com/GolpoToonsAcademy",
  telegram: "https://t.me/GolpoToonsAcademy",
  whatsapp: "https://wa.me/8801540683549",
  instagram: "https://www.instagram.com/GolpoToonsAcademy",
};

// ✅ Announcement Banner এর টেক্সট এখানে পরিবর্তন করো
const BANNER_MESSAGES = [
  "🔥 সীমিত সময়ের অফার! 2D Animation Master Course এ ৫০% ছাড় — আজই ভর্তি হন!",
  "🎓 নতুন ব্যাচ শুরু হচ্ছে — Adobe Animate CC Advanced Course Bangla | আসন সীমিত!",
  "🚀 ফ্রি ট্রায়াল ক্লাস পেতে আমাদের Telegram চ্যানেলে যোগ দিন!",
];

function WhatsAppIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.737 5.472 2.028 7.772L0 32l8.468-2.001A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0z" fill="#25D366"/>
      <path d="M23.507 19.62c-.358-.18-2.118-1.045-2.445-1.164-.327-.12-.565-.18-.803.18-.238.358-.922 1.164-1.13 1.402-.208.239-.416.269-.774.09-.358-.18-1.512-.557-2.88-1.777-1.064-.95-1.782-2.122-1.99-2.48-.208-.358-.022-.552.156-.73.16-.16.358-.418.537-.627.179-.209.239-.358.358-.597.12-.239.06-.448-.03-.627-.09-.18-.803-1.94-1.1-2.658-.29-.698-.584-.603-.803-.614-.208-.01-.447-.012-.685-.012-.238 0-.625.09-.952.448-.327.358-1.25 1.22-1.25 2.975s1.28 3.45 1.458 3.688c.18.239 2.52 3.85 6.104 5.396.853.37 1.519.59 2.038.755.857.273 1.637.235 2.254.142.688-.103 2.118-.866 2.416-1.703.298-.836.298-1.552.209-1.702-.09-.15-.328-.24-.686-.42z" fill="#fff"/>
    </svg>
  );
}

function YouTubeIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#FF0000" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

function FacebookIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.532-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
    </svg>
  );
}

function TelegramIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#26A5E4" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  );
}

function InstagramIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433"/>
          <stop offset="25%" stopColor="#e6683c"/>
          <stop offset="50%" stopColor="#dc2743"/>
          <stop offset="75%" stopColor="#cc2366"/>
          <stop offset="100%" stopColor="#bc1888"/>
        </linearGradient>
      </defs>
      <path fill="url(#ig)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162S8.597 18.163 12 18.163s6.162-2.759 6.162-6.162S15.403 5.838 12 5.838zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

// ─── Announcement Banner ───────────────────────────────────────────────────────
function AnnouncementBanner({ onClose }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setMsgIndex(i => (i + 1) % BANNER_MESSAGES.length), 4000);
    return () => clearInterval(t);
  }, []);

  if (!visible) return null;

  return (
    <div style={{
      background: "linear-gradient(90deg, #e94560 0%, #c2185b 40%, #a855f7 100%)",
      padding: "10px 24px",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
      position: "relative", zIndex: 1001,
    }}>
      <div style={{ overflow: "hidden", flex: 1, textAlign: "center" }}>
        <span style={{
          color: "#fff", fontSize: 13, fontWeight: 600,
          display: "inline-block",
          animation: "bannerSlide 0.5s ease",
          key: msgIndex,
        }}>
          {BANNER_MESSAGES[msgIndex]}
        </span>
      </div>
      <div style={{ display: "flex", gap: 6, position: "absolute", right: 60 }}>
        {BANNER_MESSAGES.map((_, i) => (
          <button key={i} onClick={() => setMsgIndex(i)} style={{
            width: i === msgIndex ? 18 : 6, height: 6,
            borderRadius: 3, border: "none", cursor: "pointer",
            background: i === msgIndex ? "#fff" : "rgba(255,255,255,0.4)",
            transition: "all 0.3s", padding: 0,
          }} />
        ))}
      </div>
      <button onClick={() => { setVisible(false); onClose && onClose(); }} style={{
        background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "50%",
        width: 24, height: 24, color: "#fff", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 14, flexShrink: 0, position: "absolute", right: 16,
      }}>✕</button>
    </div>
  );
}

// ─── Countdown Timer ───────────────────────────────────────────────────────────
function CountdownTimer({ targetHours = 23 }) {
  const [time, setTime] = useState({ h: targetHours, m: 59, s: 59 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return { h: targetHours, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const pad = n => String(n).padStart(2, "0");

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {[{ v: pad(time.h), l: "ঘণ্টা" }, { v: pad(time.m), l: "মিনিট" }, { v: pad(time.s), l: "সেকেন্ড" }].map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{
              background: "#0f172a", border: "1px solid #e94560",
              borderRadius: 8, padding: "6px 10px",
              color: "#e94560", fontWeight: 900, fontSize: 20, minWidth: 44,
              fontVariantNumeric: "tabular-nums",
            }}>{item.v}</div>
            <div style={{ color: "#64748b", fontSize: 10, marginTop: 2 }}>{item.l}</div>
          </div>
          {i < 2 && <span style={{ color: "#e94560", fontWeight: 900, fontSize: 20, marginBottom: 14 }}>:</span>}
        </div>
      ))}
    </div>
  );
}

const courses = [
  {
    id: 1,
    title: "2D অ্যানিমেশন মাস্টার কোর্স",
    titleEn: "2D & 2.5D Animation Master Course",
    instructor: "MD Golpo Hossen",
    price: 2499,
    originalPrice: 4999,
    rating: 5.0,
    reviews: 24,
    videos: 170,
    badge: "BESTSELLER",
    badgeColor: "#f59e0b",
    category: "Animation",
    level: "Beginner to Advanced",
    thumbnail: null,
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    accent: "#e94560",
    description: "Adobe Animate দিয়ে প্রফেশনাল 2D অ্যানিমেশন শিখুন একদম বেসিক থেকে অ্যাডভান্স পর্যন্ত।",
    includes: ["170+ রেকর্ডেড ভিডিও", "LIVE ক্লাস সাপোর্ট", "সার্টিফিকেট", "লাইফটাইম অ্যাক্সেস"],
  },
  {
    id: 2,
    title: "কার্টুন এনিমেশন অ্যাডভান্স কোর্স",
    titleEn: "Cartoon Animation Advance Course",
    instructor: "Takiullah Tanim, Sagor Das",
    price: 1999,
    originalPrice: 3999,
    rating: 5.0,
    reviews: 12,
    videos: 100,
    badge: "HOT",
    badgeColor: "#ef4444",
    category: "Animation",
    level: "Intermediate",
    thumbnail: null,
    gradient: "linear-gradient(135deg, #0d0d0d 0%, #1a0533 50%, #2d1b69 100%)",
    accent: "#a855f7",
    description: "Adobe Animate CC-এর সব অ্যাডভান্স ফিচার শিখুন এবং প্রফেশনাল কার্টুন তৈরি করুন।",
    includes: ["100+ রেকর্ডেড লেসন", "লাইফটাইম অ্যাক্সেস", "সার্টিফিকেট", "ডাউনলোডযোগ্য রিসোর্স"],
  },
  {
    id: 3,
    title: "Freepik, Vecteezy & Adobe Stock কন্ট্রিবিউটর কোর্স",
    titleEn: "Stock Contributor Complete Course",
    instructor: "MD Golpo Hossen",
    price: 1499,
    originalPrice: 2999,
    rating: 4.8,
    reviews: 8,
    videos: 60,
    badge: "NEW",
    badgeColor: "#22c55e",
    category: "Freelancing",
    level: "Beginner",
    thumbnail: null,
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    accent: "#06b6d4",
    description: "স্টক মার্কেটপ্লেসে কন্ট্রিবিউট করে অনলাইনে আয় শুরু করুন। সম্পূর্ণ গাইড।",
    includes: ["60+ ভিডিও লেসন", "লাইফটাইম অ্যাক্সেস", "সার্টিফিকেট", "প্র্যাকটিক্যাল প্রজেক্ট"],
  },
];

const testimonials = [
  {
    name: "Rahim Uddin",
    avatar: "RU",
    rating: 5,
    color: "#e94560",
    text: "গল্পটুনস একাডেমির কোর্স করে আমি সত্যিই অবাক হয়ে গেছি। স্যার এত সুন্দরভাবে শিখিয়েছেন যে একদম নতুনরাও সহজেই বুঝতে পারবে। 2.5D অ্যানিমেশন এখন আমার পেশা!",
  },
  {
    name: "Sadia Islam",
    avatar: "SI",
    rating: 5,
    color: "#a855f7",
    text: "এই কোর্সটি আমার জীবন বদলে দিয়েছে। ঘরে বসে প্রফেশনাল অ্যানিমেশন শিখতে পেরেছি। লাইভ সাপোর্ট অসাধারণ, যেকোনো সমস্যায় তুরন্ত সমাধান পাই।",
  },
  {
    name: "Karim Molla",
    avatar: "KM",
    rating: 5,
    color: "#06b6d4",
    text: "Golpo Toons Academy-র 2.5D Animation Course সত্যি অসাধারণ! ইন্সট্রাক্টর খুব পরিষ্কারভাবে প্রতিটি স্টেপ বুঝিয়েছেন। বিগিনার থেকে এক্সপার্ট সবার জন্য উপযোগী।",
  },
];

const stats = [
  { value: "100+", label: "Course Complete" },
  { value: "200+", label: "Record Videos" },
  { value: "500+", label: "Enroll" },
  { value: "100%", label: "Student Rating" },
];

function StarRating({ rating, size = 16 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i <= rating ? "#f59e0b" : "#374151"}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Modal({ course, onClose, onEnroll }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", payment: "bkash" });
  const [txn, setTxn] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!course) return null;

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !txn) return;
    setSaving(true);
    try {
      let enrollments = [];
      try {
        const existing = await window.storage.get("gta:enrollments", true);
        if (existing) enrollments = JSON.parse(existing.value);
      } catch (_) {}
      const newEntry = {
        id: Date.now().toString(),
        name: form.name, email: form.email, phone: form.phone,
        payment: form.payment, txnId: txn,
        courseId: course.id, courseTitle: course.title, coursePrice: course.price,
        status: "pending", enrolledAt: new Date().toISOString(),
      };
      enrollments.unshift(newEntry);
      await window.storage.set("gta:enrollments", JSON.stringify(enrollments), true);
    } catch (err) { console.error("Storage error:", err); }
    setSaving(false);
    onEnroll(course.id);
    setSubmitted(true);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
    }}>
      <div style={{
        background: "#0f172a", border: "1px solid #1e293b",
        borderRadius: 20, width: "100%", maxWidth: 500,
        maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 25px 80px rgba(233,69,96,0.3)",
      }}>
        {submitted ? (
          <div style={{ padding: 48, textAlign: "center" }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "linear-gradient(135deg,#22c55e,#16a34a)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 24px", fontSize: 36,
            }}>✓</div>
            <h2 style={{ color: "#22c55e", fontSize: 24, fontWeight: 800, marginBottom: 12 }}>এনরোল সফল হয়েছে!</h2>
            <p style={{ color: "#94a3b8", marginBottom: 8 }}>আপনার এনরোলমেন্ট কনফার্মেশন আপনার ইমেইলে পাঠানো হবে।</p>
            <p style={{ color: "#64748b", fontSize: 14, marginBottom: 32 }}>আমাদের টিম ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবে।</p>
            <button onClick={onClose} style={{
              background: "linear-gradient(135deg,#e94560,#c2185b)",
              color: "#fff", border: "none", borderRadius: 12,
              padding: "14px 40px", fontWeight: 700, cursor: "pointer", fontSize: 16,
            }}>বন্ধ করুন</button>
          </div>
        ) : (
          <>
            <div style={{
              padding: "24px 28px 0", borderBottom: "1px solid #1e293b",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div>
                <div style={{ color: "#e94560", fontSize: 12, fontWeight: 700, letterSpacing: 2, marginBottom: 4 }}>COURSE ENROLLMENT</div>
                <h3 style={{ color: "#f1f5f9", fontSize: 18, fontWeight: 700, margin: 0 }}>{course.title}</h3>
              </div>
              <button onClick={onClose} style={{
                background: "#1e293b", border: "none", borderRadius: 8,
                width: 36, height: 36, color: "#94a3b8", cursor: "pointer",
                fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center",
              }}>×</button>
            </div>

            <div style={{ padding: "0 28px", display: "flex", gap: 8, marginTop: 20 }}>
              {["তথ্য দিন", "পেমেন্ট করুন"].map((s, i) => (
                <div key={i} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{
                    height: 4, borderRadius: 2,
                    background: step >= i + 1 ? "#e94560" : "#1e293b",
                    marginBottom: 8, transition: "background 0.3s",
                  }} />
                  <span style={{ fontSize: 12, color: step >= i + 1 ? "#e94560" : "#475569" }}>{s}</span>
                </div>
              ))}
            </div>

            <div style={{ padding: 28 }}>
              {step === 1 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{
                    background: "#1e293b", borderRadius: 12, padding: 16,
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <span style={{ color: "#94a3b8", fontSize: 14 }}>কোর্স মূল্য</span>
                    <div>
                      <span style={{ color: "#475569", textDecoration: "line-through", fontSize: 14, marginRight: 8 }}>৳{course.originalPrice}</span>
                      <span style={{ color: "#22c55e", fontWeight: 800, fontSize: 20 }}>৳{course.price}</span>
                    </div>
                  </div>
                  {[
                    { label: "আপনার নাম", key: "name", type: "text", placeholder: "পূর্ণ নাম লিখুন" },
                    { label: "ইমেইল", key: "email", type: "email", placeholder: "আপনার ইমেইল" },
                    { label: "ফোন নম্বর", key: "phone", type: "tel", placeholder: "01XXXXXXXXX" },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>{f.label}</label>
                      <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                        onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                        style={{
                          width: "100%", background: "#1e293b", border: "1px solid #334155",
                          borderRadius: 10, padding: "12px 16px", color: "#f1f5f9",
                          fontSize: 15, outline: "none", boxSizing: "border-box",
                        }} />
                    </div>
                  ))}
                  <button onClick={() => { if (form.name && form.email && form.phone) setStep(2); }}
                    style={{
                      background: "linear-gradient(135deg,#e94560,#c2185b)",
                      color: "#fff", border: "none", borderRadius: 12,
                      padding: "14px", fontWeight: 700, cursor: "pointer",
                      fontSize: 16, marginTop: 8, transition: "opacity 0.2s",
                      opacity: form.name && form.email && form.phone ? 1 : 0.5,
                    }}>পরের ধাপ →</button>
                </div>
              )}

              {step === 2 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ color: "#94a3b8", fontSize: 14, marginBottom: 4 }}>পেমেন্ট পদ্ধতি বেছে নিন</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                    {[
                      { value: "bkash", label: "bKash", color: "#e2136e" },
                      { value: "nagad", label: "Nagad", color: "#f26b0f" },
                      { value: "rocket", label: "Rocket", color: "#8b44ac" },
                    ].map(p => (
                      <button key={p.value} onClick={() => setForm({ ...form, payment: p.value })} style={{
                        background: form.payment === p.value ? `${p.color}22` : "#1e293b",
                        border: `2px solid ${form.payment === p.value ? p.color : "#334155"}`,
                        borderRadius: 10, padding: "12px 8px", color: form.payment === p.value ? p.color : "#94a3b8",
                        cursor: "pointer", fontWeight: 700, fontSize: 14, transition: "all 0.2s",
                      }}>{p.label}</button>
                    ))}
                  </div>
                  <div style={{
                    background: "#1e293b", borderRadius: 12, padding: 16,
                    border: "1px solid #334155",
                  }}>
                    <div style={{ color: "#94a3b8", fontSize: 13, marginBottom: 8 }}>পেমেন্ট নম্বর:</div>
                    <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 18 }}>01XXXXXXXXX</div>
                    <div style={{ color: "#64748b", fontSize: 12, marginTop: 4 }}>
                      পরিমাণ: <span style={{ color: "#22c55e", fontWeight: 700 }}>৳{course.price}</span>
                    </div>
                  </div>
                  <div>
                    <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>ট্রানজেকশন আইডি (TxID)</label>
                    <input type="text" placeholder="পেমেন্টের পর TxID লিখুন" value={txn}
                      onChange={e => setTxn(e.target.value)}
                      style={{
                        width: "100%", background: "#1e293b", border: "1px solid #334155",
                        borderRadius: 10, padding: "12px 16px", color: "#f1f5f9",
                        fontSize: 15, outline: "none", boxSizing: "border-box",
                      }} />
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setStep(1)} style={{
                      flex: 1, background: "#1e293b", color: "#94a3b8", border: "none",
                      borderRadius: 12, padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: 15,
                    }}>← পেছনে</button>
                    <button onClick={handleSubmit} disabled={saving || !txn} style={{
                      flex: 2, background: "linear-gradient(135deg,#e94560,#c2185b)",
                      color: "#fff", border: "none", borderRadius: 12,
                      padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: 15,
                      opacity: txn ? 1 : 0.5,
                    }}>{saving ? "সাবমিট হচ্ছে..." : "✓ কনফার্ম করুন"}</button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CourseCard({ course, onEnroll }) {
  const [hovered, setHovered] = useState(false);
  const icons = { 1: "🎬", 2: "🎭", 3: "💰" };
  const icon = icons[course.id] || "🎓";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f172a", borderRadius: 20,
        border: `1px solid ${hovered ? course.accent + "66" : "#1e293b"}`,
        overflow: "hidden", transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: hovered ? "translateY(-10px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 24px 60px ${course.accent}33` : "0 4px 20px rgba(0,0,0,0.3)",
        display: "flex", flexDirection: "column",
      }}
    >
      <div style={{
        height: 200, background: course.gradient,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ fontSize: 72, filter: "drop-shadow(0 4px 20px rgba(0,0,0,0.5))" }}>{icon}</div>
        {course.badge && (
          <div style={{
            position: "absolute", top: 14, left: 14,
            background: course.badgeColor, color: "#fff",
            fontSize: 11, fontWeight: 800, padding: "4px 10px",
            borderRadius: 6, letterSpacing: 1,
          }}>{course.badge}</div>
        )}
        <div style={{
          position: "absolute", top: 14, right: 14,
          background: "rgba(0,0,0,0.6)", color: "#94a3b8",
          fontSize: 12, padding: "4px 10px", borderRadius: 6,
        }}>{course.videos}+ ভিডিও</div>
        {/* Discount badge */}
        <div style={{
          position: "absolute", bottom: 14, right: 14,
          background: "#14532d", color: "#22c55e",
          padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700,
        }}>{Math.round((1 - course.price / course.originalPrice) * 100)}% ছাড়</div>
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 60,
          background: "linear-gradient(to top, #0f172a, transparent)",
        }} />
      </div>

      <div style={{ padding: "20px 22px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{
          display: "inline-block", background: `${course.accent}22`,
          color: course.accent, fontSize: 11, fontWeight: 700,
          padding: "3px 10px", borderRadius: 20, marginBottom: 10, letterSpacing: 1,
        }}>{course.category} • {course.level}</div>

        <h3 style={{ color: "#f1f5f9", fontSize: 16, fontWeight: 700, marginBottom: 10, lineHeight: 1.5 }}>{course.title}</h3>
        <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6, marginBottom: 14, flex: 1 }}>{course.description}</p>

        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          {course.includes.slice(0, 2).map((item, i) => (
            <span key={i} style={{
              background: "#1e293b", color: "#94a3b8",
              fontSize: 11, padding: "3px 8px", borderRadius: 6,
            }}>✓ {item}</span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <StarRating rating={course.rating} />
          <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 14 }}>{course.rating}</span>
          <span style={{ color: "#475569", fontSize: 13 }}>({course.reviews} রিভিউ)</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <span style={{ color: "#475569", textDecoration: "line-through", fontSize: 14 }}>৳{course.originalPrice}</span>
            <span style={{ color: "#22c55e", fontWeight: 800, fontSize: 24, marginLeft: 8 }}>৳{course.price}</span>
          </div>
        </div>

        <button onClick={() => onEnroll(course)} style={{
          background: `linear-gradient(135deg, ${course.accent}, ${course.accent}bb)`,
          color: "#fff", border: "none", borderRadius: 12,
          padding: "14px", fontWeight: 700, cursor: "pointer",
          fontSize: 15, transition: "all 0.2s",
          boxShadow: `0 4px 20px ${course.accent}44`,
        }}>🎓 এখনই এনরোল করুন</button>
      </div>
    </div>
  );
}

// ─── Promo Banner (Hero-এর নিচে) ──────────────────────────────────────────────
function PromoBanner({ onEnroll }) {
  return (
    <section style={{
      background: "linear-gradient(135deg, #1a0533 0%, #2d1b69 50%, #0f3460 100%)",
      padding: "40px 24px", position: "relative", overflow: "hidden",
    }}>
      {/* Decorative glow */}
      <div style={{
        position: "absolute", top: "-50%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)",
        filter: "blur(30px)", pointerEvents: "none",
      }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 24,
        }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(233,69,96,0.2)", border: "1px solid rgba(233,69,96,0.5)",
              borderRadius: 30, padding: "4px 14px", marginBottom: 12,
            }}>
              <span style={{ color: "#e94560", fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>⚡ LIMITED TIME OFFER</span>
            </div>
            <h3 style={{ color: "#fff", fontSize: "clamp(18px, 2.5vw, 28px)", fontWeight: 900, marginBottom: 8 }}>
              🔥 Master Course এ <span style={{ color: "#f59e0b" }}>৫০% ছাড়!</span>
            </h3>
            <p style={{ color: "#94a3b8", fontSize: 14 }}>অফার শেষ হওয়ার আগেই ভর্তি হন — আসন সীমিত!</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
            <div>
              <div style={{ color: "#64748b", fontSize: 12, marginBottom: 8, textAlign: "center" }}>অফার শেষ হবে</div>
              <CountdownTimer targetHours={23} />
            </div>
            <button onClick={() => onEnroll && onEnroll(courses[0])} style={{
              background: "linear-gradient(135deg,#e94560,#c2185b)",
              color: "#fff", border: "none", borderRadius: 50,
              padding: "16px 36px", fontWeight: 800, cursor: "pointer",
              fontSize: 16, boxShadow: "0 8px 30px rgba(233,69,96,0.5)",
              whiteSpace: "nowrap",
              animation: "pulse 2s ease-in-out infinite",
            }}>এখনই ভর্তি হন 🎓</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function GolpoToonsAcademy() {
  const [activePage, setActivePage] = useState("home");
  const [enrollModal, setEnrollModal] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [notification, setNotification] = useState(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTestimonialIndex(i => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const showNotification = (msg, color = "#22c55e") => {
    setNotification({ msg, color });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEnroll = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses(prev => [...prev, courseId]);
      showNotification("🎉 এনরোল সফল! আপনাকে স্বাগতম!");
    }
    setEnrollModal(null);
  };

  const navLinks = [
    { id: "home", label: "HOME" },
    { id: "courses", label: "COURSES" },
    { id: "about", label: "ABOUT US" },
    { id: "contact", label: "CONTACT" },
  ];

  // ─── Navbar top offset based on banner ────────────────────────────────────
  const bannerH = bannerVisible ? 40 : 0;
  const navTop = bannerH;

  const renderHome = () => (
    <div>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #020817 0%, #0d1b3e 40%, #0f172a 100%)",
        minHeight: "88vh", display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden", padding: "80px 0 40px",
      }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${Math.random() * 4 + 1}px`, height: `${Math.random() * 4 + 1}px`,
            background: i % 3 === 0 ? "#e94560" : i % 3 === 1 ? "#a855f7" : "#06b6d4",
            borderRadius: "50%",
            top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.6 + 0.2,
            animation: `float ${Math.random() * 4 + 3}s ease-in-out infinite alternate`,
            animationDelay: `${Math.random() * 2}s`,
          }} />
        ))}
        <div style={{
          position: "absolute", top: "20%", right: "10%",
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, #e9456022 0%, transparent 70%)", filter: "blur(40px)",
        }} />
        <div style={{
          position: "absolute", bottom: "10%", left: "5%",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, #a855f722 0%, transparent 70%)", filter: "blur(40px)",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.8s ease",
            }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(233,69,96,0.15)", border: "1px solid rgba(233,69,96,0.3)",
                borderRadius: 30, padding: "6px 16px", marginBottom: 24,
              }}>
                <span style={{ color: "#e94560", fontSize: 13, fontWeight: 600 }}>🎬 2D অ্যানিমেশন শিখুন...</span>
              </div>

              <h1 style={{
                color: "#f59e0b", fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 900, lineHeight: 1.3, marginBottom: 16,
                textShadow: "0 0 40px rgba(245,158,11,0.4)",
              }}>
                ঘরে বসে প্রফেশনাল<br />অ্যানিমেশন শিখতে...
              </h1>

              <p style={{ color: "#94a3b8", fontSize: 18, marginBottom: 8 }}>আজই ভর্তি হন আমাদের কোর্সে</p>
              <p style={{ color: "#64748b", fontSize: 15, marginBottom: 36, lineHeight: 1.7 }}>
                গল্পটুনস একাডেমিতে স্বাগতম। আমরা বাংলাদেশের সেরা অ্যানিমেশন শিক্ষা প্রতিষ্ঠান।
                একদম বেসিক থেকে প্রফেশনাল লেভেল পর্যন্ত শিখুন।
              </p>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
                {["⭐ ৫/৫ রেটিং", "🎓 ৫০০+ শিক্ষার্থী", "🏆 সার্টিফিকেট"].map((b, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.06)", border: "1px solid #1e293b",
                    borderRadius: 20, padding: "6px 14px",
                    color: "#94a3b8", fontSize: 13, fontWeight: 600,
                  }}>{b}</div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button onClick={() => setActivePage("courses")} style={{
                  background: "linear-gradient(135deg,#e94560,#c2185b)", color: "#fff",
                  border: "none", borderRadius: 50, padding: "14px 32px",
                  fontWeight: 700, cursor: "pointer", fontSize: 15,
                  boxShadow: "0 8px 30px rgba(233,69,96,0.4)",
                  animation: "pulse 2s ease-in-out infinite",
                }}>🎓 এখনই ভর্তি হন</button>
                <button onClick={() => setActivePage("contact")} style={{
                  background: "transparent", color: "#f1f5f9",
                  border: "2px solid #334155", borderRadius: 50, padding: "14px 32px",
                  fontWeight: 700, cursor: "pointer", fontSize: 15,
                }}>যোগাযোগ করুন →</button>
              </div>
            </div>

            <div style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.8s ease 0.2s",
              display: "flex", justifyContent: "center", alignItems: "center",
            }}>
              <div style={{
                width: 340, height: 340,
                background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "1px solid #1e293b",
                boxShadow: "0 20px 80px rgba(233,69,96,0.2), inset 0 0 60px rgba(233,69,96,0.05)",
                animation: "morph 8s ease-in-out infinite",
                position: "relative",
              }}>
                <div style={{ fontSize: 120, filter: "drop-shadow(0 0 30px rgba(245,158,11,0.5))" }}>🎬</div>
                <div style={{
                  position: "absolute", top: -10, right: -10,
                  background: "#e94560", color: "#fff", borderRadius: 12,
                  padding: "8px 14px", fontSize: 13, fontWeight: 700,
                  boxShadow: "0 4px 20px rgba(233,69,96,0.5)",
                }}>LIVE 🔴</div>
                <div style={{
                  position: "absolute", bottom: -10, left: -10,
                  background: "#1e293b", color: "#94a3b8", borderRadius: 12,
                  padding: "8px 14px", fontSize: 12, fontWeight: 600,
                  border: "1px solid #334155",
                }}>500+ Students 🎓</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ NEW: Promo Banner with Countdown */}
      <PromoBanner onEnroll={setEnrollModal} />

      {/* Stats */}
      <section style={{ background: "linear-gradient(135deg, #e94560, #c2185b, #9c1040)", padding: "32px 0" }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20,
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ color: "#fff", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, fontWeight: 500, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Courses Preview */}
      <section style={{ background: "#020817", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ color: "#e94560", fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>OUR COURSES</div>
            <h2 style={{ color: "#e94560", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, marginBottom: 12 }}>আমাদের জনপ্রিয় কোর্সগুলো...</h2>
            <p style={{ color: "#64748b", fontSize: 16 }}>একদম বেসিক থেকে হাতে কলমে শেখা...</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {courses.map(c => <CourseCard key={c.id} course={c} onEnroll={setEnrollModal} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => setActivePage("courses")} style={{
              background: "linear-gradient(135deg,#e94560,#c2185b)",
              color: "#fff", border: "none", borderRadius: 50,
              padding: "16px 48px", fontWeight: 700, cursor: "pointer",
              fontSize: 16, boxShadow: "0 8px 30px rgba(233,69,96,0.4)",
            }}>সব কোর্স দেখুন →</button>
          </div>
        </div>
      </section>

      {/* ✅ NEW: Feature Highlights Banner */}
      <section style={{ background: "#0a0f1e", padding: "60px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {[
              { icon: "🎥", title: "রেকর্ডেড ভিডিও", desc: "যেকোনো সময় যেকোনো জায়গা থেকে দেখুন", color: "#e94560" },
              { icon: "🔴", title: "লাইভ ক্লাস", desc: "সরাসরি ইন্সট্রাক্টরের সাথে প্রশ্ন করুন", color: "#a855f7" },
              { icon: "📜", title: "সার্টিফিকেট", desc: "কোর্স শেষে প্রফেশনাল সার্টিফিকেট পান", color: "#06b6d4" },
              { icon: "♾️", title: "লাইফটাইম অ্যাক্সেস", desc: "একবার কিনুন, সারাজীবন শিখুন", color: "#22c55e" },
            ].map((f, i) => (
              <div key={i} style={{
                background: "#0f172a", borderRadius: 16,
                border: `1px solid ${f.color}33`, padding: 24,
                display: "flex", flexDirection: "column", gap: 12,
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = f.color + "88"}
              onMouseLeave={e => e.currentTarget.style.borderColor = f.color + "33"}
              >
                <div style={{ fontSize: 36 }}>{f.icon}</div>
                <div style={{ color: f.color, fontWeight: 700, fontSize: 16 }}>{f.title}</div>
                <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section style={{ background: "#020817", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#e94560", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 900, textAlign: "center", marginBottom: 48 }}>
            আমাদের কমিউনিটি
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {[
              { platform: "YouTube", type: "Channel", value: "3.7K", unit: "Subscribers", desc: "আমাদের কার্টুন চ্যানেল সাবস্ক্রাইব করুন", color: "#ef4444", link: SOCIAL_LINKS.youtube, Icon: YouTubeIcon },
              { platform: "Telegram", type: "Channel", value: "250", unit: "Subscribers", desc: "আমাদের টেলিগ্রাম চ্যানেলে ফ্রিতে অ্যানিমেশন শিখতে চ্যানেলটি সাবস্ক্রাইব করুন", color: "#26A5E4", link: SOCIAL_LINKS.telegram, Icon: TelegramIcon },
              { platform: "Facebook", type: "Group", value: "1.5K", unit: "Members", desc: "আমাদের ফেসবুক গ্রুপে যোগ দিন অ্যানিমেশন শিখুন এবং সৃজনশীল কমিউনিটির মানুষ হয়ে যান", color: "#1877F2", link: SOCIAL_LINKS.facebook, Icon: FacebookIcon },
            ].map((c, i) => (
              <div key={i} style={{
                background: "#0f172a", borderRadius: 20,
                border: `1px solid ${c.color}44`, padding: 28, transition: "all 0.3s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <div style={{ background: c.color, color: "#fff", fontSize: 12, fontWeight: 800, padding: "4px 12px", borderRadius: 20 }}>{c.platform}</div>
                  <div style={{ background: "#e94560", color: "#fff", fontSize: 12, fontWeight: 800, padding: "4px 12px", borderRadius: 20 }}>{c.type}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                  <c.Icon size={34} />
                  <div style={{ color: "#f1f5f9", fontSize: 38, fontWeight: 900 }}>{c.value}</div>
                </div>
                <div style={{ color: "#94a3b8", fontWeight: 600, marginBottom: 16 }}>{c.unit}</div>
                <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>{c.desc}</p>
                <a href={c.link} target="_blank" rel="noreferrer" style={{
                  background: c.color, color: "#fff",
                  border: "none", borderRadius: 30, padding: "10px 24px",
                  fontWeight: 700, cursor: "pointer", fontSize: 14, width: "100%",
                  display: "block", textAlign: "center", textDecoration: "none",
                }}>যুক্ত হন</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: "#0a0f1e", padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ textAlign: "center", color: "#f1f5f9", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700, marginBottom: 8 }}>
            শিক্ষার্থীদের মতামত
          </h2>
          <p style={{ textAlign: "center", color: "#475569", marginBottom: 48, fontSize: 16 }}>আমাদের সফল শিক্ষার্থীরা কী বলছেন</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                background: "#0f172a", borderRadius: 20,
                border: `1px solid ${testimonialIndex === i ? t.color + "66" : "#1e293b"}`,
                padding: 28, position: "relative", overflow: "hidden",
                transform: testimonialIndex === i ? "scale(1.02)" : "scale(1)",
                transition: "all 0.3s",
              }}>
                <div style={{
                  position: "absolute", top: 0, right: 0,
                  width: 80, height: 80, background: `${t.color}33`,
                  borderRadius: "0 20px 0 100%",
                  display: "flex", alignItems: "flex-start", justifyContent: "flex-end",
                  paddingTop: 12, paddingRight: 16,
                }}>
                  <span style={{ color: t.color, fontSize: 28, fontWeight: 900, lineHeight: 1 }}>"</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontWeight: 800, fontSize: 18,
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                    <StarRating rating={t.rating} size={14} />
                  </div>
                </div>
                <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7 }}>{t.text}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimonialIndex(i)} style={{
                width: i === testimonialIndex ? 24 : 8, height: 8,
                borderRadius: 4, border: "none", cursor: "pointer",
                background: i === testimonialIndex ? "#e94560" : "#1e293b",
                transition: "all 0.3s",
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{
        background: "linear-gradient(135deg, #1a1a2e, #16213e)",
        padding: "80px 24px", textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(233,69,96,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(168,85,247,0.15) 0%, transparent 50%)",
        }} />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🚀</div>
          <h2 style={{ color: "#f1f5f9", fontSize: "clamp(24px, 3vw, 44px)", fontWeight: 900, marginBottom: 16 }}>
            প্রফেশনাল ২ডি এনিমেশন br />
            <span style={{ color: "#f59e0b" }}>শিখুন আজই</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: 17, marginBottom: 36, lineHeight: 1.7 }}>
            170+ প্রি-রেকর্ডেড ভিডিও + LIVE ক্লাস সহ সম্পূর্ণ কোর্স।
            আজই শুরু করুন আপনার অ্যানিমেশন যাত্রা!
          </p>
          <button onClick={() => setActivePage("courses")} style={{
            background: "linear-gradient(135deg,#e94560,#c2185b)",
            color: "#fff", border: "none", borderRadius: 50,
            padding: "18px 56px", fontWeight: 800, cursor: "pointer",
            fontSize: 18, boxShadow: "0 8px 40px rgba(233,69,96,0.5)",
          }}>এখনই এনরোল করুন 🎓</button>
        </div>
      </section>
    </div>
  );

  const renderCourses = () => (
    <div style={{ background: "#020817", minHeight: "100vh", padding: "120px 0 80px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: "#e94560", fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>ALL COURSES</div>
          <h2 style={{ color: "#f1f5f9", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, marginBottom: 12 }}>আমাদের সব কোর্স</h2>
          <p style={{ color: "#64748b", fontSize: 16 }}>আপনার পছন্দের কোর্সে এনরোল করুন</p>
        </div>
        {/* ✅ Offer strip on courses page */}
        <div style={{
          background: "linear-gradient(90deg, #14532d, #166534)",
          borderRadius: 14, padding: "16px 24px", marginBottom: 40,
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 24 }}>🎉</span>
            <div>
              <div style={{ color: "#22c55e", fontWeight: 800, fontSize: 15 }}>বিশেষ অফার চলছে!</div>
              <div style={{ color: "#86efac", fontSize: 13 }}>সকল কোর্সে ৫০% পর্যন্ত ছাড় — সীমিত সময়ের জন্য</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: "#86efac", fontSize: 13 }}>শেষ হবে:</span>
            <CountdownTimer targetHours={23} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 28 }}>
          {courses.map(c => <CourseCard key={c.id} course={c} onEnroll={setEnrollModal} />)}
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div style={{ background: "#020817", minHeight: "100vh", padding: "120px 0 80px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: "#e94560", fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>ABOUT US</div>
          <h2 style={{ color: "#f1f5f9", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900 }}>আমাদের সম্পর্কে</h2>
        </div>
        <div style={{
          background: "#0f172a", borderRadius: 24, border: "1px solid #1e293b", padding: 48,
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48,
        }}>
          <div>
            <div style={{ fontSize: 80, marginBottom: 24, textAlign: "center" }}>🎬</div>
            <h3 style={{ color: "#f59e0b", fontSize: 24, fontWeight: 800, textAlign: "center", marginBottom: 16 }}>Golpo Toons Academy</h3>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, textAlign: "center" }}>
              গল্পটুনস একাডেমি বাংলাদেশের প্রথম সারির অনলাইন অ্যানিমেশন শিক্ষা প্রতিষ্ঠান।
              আমরা বিশ্বাস করি যে সবাই অ্যানিমেশন শিখতে পারে, যদি সঠিক গাইডেন্স পাওয়া যায়।
            </p>
          </div>
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: "🎯", title: "আমাদের লক্ষ্য", text: "বাংলাদেশের প্রতিটি ঘরে প্রফেশনাল অ্যানিমেটর তৈরি করা।" },
                { icon: "💡", title: "আমাদের পদ্ধতি", text: "হাতে-কলমে শেখা, লাইভ ক্লাস, এবং রেকর্ডেড ভিডিওর মাধ্যমে।" },
                { icon: "🏆", title: "আমাদের সাফল্য", text: "500+ সফল শিক্ষার্থী যারা এখন প্রফেশনাল অ্যানিমেটর।" },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "#1e293b", borderRadius: 14, padding: 18,
                  display: "flex", gap: 16, alignItems: "flex-start",
                }}>
                  <span style={{ fontSize: 28 }}>{item.icon}</span>
                  <div>
                    <div style={{ color: "#e94560", fontWeight: 700, marginBottom: 4 }}>{item.title}</div>
                    <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6 }}>{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{
          background: "#0f172a", borderRadius: 24, border: "1px solid #1e293b",
          padding: 48, marginTop: 28, textAlign: "center",
        }}>
          <div style={{
            width: 100, height: 100, borderRadius: "50%", margin: "0 auto 20px",
            background: "linear-gradient(135deg,#e94560,#a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 40, fontWeight: 800, color: "#fff",
            boxShadow: "0 8px 30px rgba(233,69,96,0.4)",
          }}>GH</div>
          <h3 style={{ color: "#f1f5f9", fontSize: 22, fontWeight: 800, marginBottom: 8 }}>MD GOLPO HOSSEN</h3>
          <div style={{ color: "#e94560", fontWeight: 600, marginBottom: 16 }}>Lead Instructor & Founder</div>
          <p style={{ color: "#94a3b8", lineHeight: 1.8, maxWidth: 500, margin: "0 auto" }}>
            ৫+ বছরের অভিজ্ঞতা সম্পন্ন প্রফেশনাল অ্যানিমেটর ও শিক্ষক। আমার লক্ষ্য হলো
            বাংলাদেশের তরুণদের ক্রিয়েটিভ ইন্ডাস্ট্রিতে প্রতিষ্ঠিত করা।
          </p>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div style={{ background: "#020817", minHeight: "100vh", padding: "120px 0 80px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ color: "#e94560", fontSize: 13, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>CONTACT</div>
          <h2 style={{ color: "#f1f5f9", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900 }}>আমাদের সাথে যোগাযোগ করুন</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginBottom: 28 }}>
          {[
            { icon: "📱", label: "WhatsApp", value: "+880 1X-XXXXXXXX", color: "#22c55e" },
            { icon: "✉️", label: "Email", value: "info@golpotoonsacademy.com", color: "#06b6d4" },
            { icon: "📘", label: "Facebook", value: "Golpo Toons Academy", color: "#818cf8" },
            { icon: "▶", label: "YouTube", value: "Golpo Toons Channel", color: "#ef4444" },
          ].map((c, i) => (
            <div key={i} style={{
              background: "#0f172a", borderRadius: 16, border: "1px solid #1e293b",
              padding: 24, display: "flex", alignItems: "center", gap: 16,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${c.color}22`, display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>{c.icon}</div>
              <div>
                <div style={{ color: c.color, fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{c.label}</div>
                <div style={{ color: "#94a3b8", fontSize: 14 }}>{c.value}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "#0f172a", borderRadius: 24, border: "1px solid #1e293b", padding: 40 }}>
          <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 20, marginBottom: 28 }}>মেসেজ পাঠান</h3>
          {contactSent ? (
            <div style={{ textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
              <div style={{ color: "#22c55e", fontWeight: 700, fontSize: 20, marginBottom: 12 }}>মেসেজ পাঠানো হয়েছে!</div>
              <div style={{ color: "#64748b" }}>আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</div>
              <button onClick={() => { setContactSent(false); setContactForm({ name: "", email: "", message: "" }); }}
                style={{
                  marginTop: 24, background: "#e94560", color: "#fff",
                  border: "none", borderRadius: 10, padding: "12px 32px",
                  fontWeight: 700, cursor: "pointer",
                }}>আবার পাঠান</button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "আপনার নাম", key: "name", type: "text", placeholder: "পূর্ণ নাম" },
                { label: "ইমেইল", key: "email", type: "email", placeholder: "আপনার ইমেইল" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} value={contactForm[f.key]}
                    onChange={e => setContactForm({ ...contactForm, [f.key]: e.target.value })}
                    style={{
                      width: "100%", background: "#1e293b", border: "1px solid #334155",
                      borderRadius: 10, padding: "12px 16px", color: "#f1f5f9",
                      fontSize: 15, outline: "none", boxSizing: "border-box",
                    }} />
                </div>
              ))}
              <div>
                <label style={{ color: "#94a3b8", fontSize: 13, display: "block", marginBottom: 8 }}>আপনার মেসেজ</label>
                <textarea placeholder="আপনার প্রশ্ন বা মেসেজ লিখুন..."
                  value={contactForm.message}
                  onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={5}
                  style={{
                    width: "100%", background: "#1e293b", border: "1px solid #334155",
                    borderRadius: 10, padding: "12px 16px", color: "#f1f5f9",
                    fontSize: 15, outline: "none", resize: "vertical", boxSizing: "border-box",
                    fontFamily: "inherit",
                  }} />
              </div>
              <button onClick={() => {
                if (contactForm.name && contactForm.email && contactForm.message) setContactSent(true);
              }} style={{
                background: "linear-gradient(135deg,#e94560,#c2185b)",
                color: "#fff", border: "none", borderRadius: 12,
                padding: "16px", fontWeight: 700, cursor: "pointer", fontSize: 16,
              }}>মেসেজ পাঠান →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Segoe UI', 'Hind Siliguri', Arial, sans-serif", background: "#020817", minHeight: "100vh" }}>
      <style>{`
        @keyframes float { from { transform: translateY(0px); } to { transform: translateY(-10px); } }
        @keyframes morph { 0%,100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; } 50% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; } }
        @keyframes slideIn { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes bannerSlide { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { box-shadow: 0 8px 30px rgba(233,69,96,0.4); } 50% { box-shadow: 0 8px 50px rgba(233,69,96,0.7); } }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #e94560; border-radius: 3px; }
        input:focus, textarea:focus { border-color: #e94560 !important; }
      `}</style>

      {/* ✅ Announcement Banner — সবার উপরে */}
      {bannerVisible && <AnnouncementBanner onClose={() => setBannerVisible(false)} />}

      {/* Notification */}
      {notification && (
        <div style={{
          position: "fixed", top: 90, right: 24, zIndex: 10000,
          background: notification.color, color: "#fff",
          borderRadius: 12, padding: "14px 24px",
          fontWeight: 700, fontSize: 15,
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          animation: "slideIn 0.3s ease",
        }}>{notification.msg}</div>
      )}

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: bannerVisible ? 40 : 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(2,8,23,0.95)" : "rgba(2,8,23,0.8)",
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrolled ? "#1e293b" : "transparent"}`,
        transition: "all 0.3s",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          height: 72, display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div onClick={() => setActivePage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: "linear-gradient(135deg,#e94560,#c2185b)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, boxShadow: "0 4px 15px rgba(233,69,96,0.4)",
            }}>🎬</div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{ color: "#e94560", fontWeight: 900, fontSize: 22 }}>Golpo</span>
                <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 18 }}>Toons</span>
              </div>
              <div style={{ color: "#64748b", fontSize: 11, letterSpacing: 2, fontWeight: 600 }}>ACADEMY</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {navLinks.map(link => (
              <button key={link.id} onClick={() => { setActivePage(link.id); setMenuOpen(false); }} style={{
                background: activePage === link.id ? "rgba(233,69,96,0.15)" : "transparent",
                color: activePage === link.id ? "#e94560" : "#94a3b8",
                border: "none", borderRadius: 8, padding: "8px 16px",
                fontWeight: 600, cursor: "pointer", fontSize: 13,
                letterSpacing: 0.5, transition: "all 0.2s",
              }}>{link.label}</button>
            ))}
            <button onClick={() => setActivePage("courses")} style={{
              background: "linear-gradient(135deg,#e94560,#c2185b)",
              color: "#fff", border: "none", borderRadius: 30,
              padding: "10px 22px", fontWeight: 700, cursor: "pointer",
              fontSize: 13, marginLeft: 8,
              boxShadow: "0 4px 15px rgba(233,69,96,0.4)",
            }}>🎓 Enroll Now</button>
          </div>
        </div>
      </nav>

      {/* Page Content — top padding accounts for banner + navbar */}
      <main style={{ paddingTop: bannerVisible ? 40 : 0 }}>
        {activePage === "home" && renderHome()}
        {activePage === "courses" && renderCourses()}
        {activePage === "about" && renderAbout()}
        {activePage === "contact" && renderContact()}
      </main>

      {/* Footer */}
      <footer style={{ background: "#020817", borderTop: "1px solid #0f172a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 12,
                  background: "linear-gradient(135deg,#e94560,#c2185b)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                }}>🎬</div>
                <div>
                  <div style={{ color: "#f1f5f9", fontWeight: 800, fontSize: 18 }}>Golpo Toons Academy</div>
                  <div style={{ color: "#475569", fontSize: 11, letterSpacing: 2 }}>ANIMATION ACADEMY</div>
                </div>
              </div>
              <p style={{ color: "#475569", lineHeight: 1.7, fontSize: 14, marginBottom: 20 }}>
                বাংলাদেশের সেরা অনলাইন অ্যানিমেশন একাডেমি। আমাদের সাথে যোগাযোগ করুন।
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {[
                  { Icon: FacebookIcon, link: SOCIAL_LINKS.facebook, label: "Facebook" },
                  { Icon: TelegramIcon, link: SOCIAL_LINKS.telegram, label: "Telegram" },
                  { Icon: YouTubeIcon, link: SOCIAL_LINKS.youtube, label: "YouTube" },
                  { Icon: InstagramIcon, link: SOCIAL_LINKS.instagram, label: "Instagram" },
                ].map(({ Icon, link, label }, i) => (
                  <a key={i} href={link} target="_blank" rel="noreferrer" title={label} style={{
                    width: 42, height: 42, borderRadius: "50%",
                    background: "#0f172a", border: "1px solid #1e293b",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    textDecoration: "none", transition: "border-color 0.2s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#e94560"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#1e293b"}
                  ><Icon size={20} /></a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ color: "#f1f5f9", fontWeight: 700, marginBottom: 20, fontSize: 15 }}>Pages</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {["Home", "Course", "Contact", "Refund Policy", "Terms & Condition", "Admission"].map(p => (
                  <a key={p} href="#" style={{ color: "#475569", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#e94560"}
                    onMouseLeave={e => e.target.style.color = "#475569"}
                  >{p}</a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ color: "#22c55e", fontWeight: 700, marginBottom: 12, fontSize: 15 }}>
                 <br />
              </div>
              <div style={{ color: "#475569", fontSize: 13, lineHeight: 1.6 }}>
                আমাদের ফ্রি রিসোর্স পেতে টেলিগ্রামে যোগ দিন।
              </div>
              <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noreferrer" style={{
                display: "inline-block", marginTop: 12,
                background: "#26A5E4", color: "#fff",
                borderRadius: 8, padding: "8px 16px",
                fontSize: 13, fontWeight: 700, textDecoration: "none",
              }}>Telegram এ যোগ দিন →</a>
            </div>
          </div>
        </div>
        <div style={{ background: "#e94560", padding: "18px 24px", textAlign: "center" }}>
          <span style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>
            ©2024 – 2025 Golpo Toons Academy. All Rights Reserved.
          </span>
        </div>
      </footer>

      {enrollModal && (
        <Modal course={enrollModal} onClose={() => setEnrollModal(null)} onEnroll={handleEnroll} />
      )}

      <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" title="WhatsApp এ যোগাযোগ করুন" style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 999,
        width: 60, height: 60, borderRadius: "50%",
        background: "#25D366",
        display: "flex", alignItems: "center", justifyContent: "center",
        textDecoration: "none",
        boxShadow: "0 4px 24px rgba(37,211,102,0.55)",
        animation: "float 2s ease-in-out infinite",
        transition: "transform 0.2s",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <WhatsAppIcon size={34} />
      </a>
    </div>
  );
}
