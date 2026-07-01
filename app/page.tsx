"use client";
import { useState, useEffect } from "react";

const SKILLS = [
  { name: "Android Development", icon: "🤖", level: 90, color: "#6C63FF" },
  { name: "JavaScript",          icon: "⚡", level: 88, color: "#F59E0B" },
  { name: "UI/UX Design",        icon: "🎨", level: 85, color: "#EC4899" },
  { name: "Python",              icon: "🐍", level: 82, color: "#3776AB" },
  { name: "Data Science",        icon: "📊", level: 78, color: "#06B6D4" },
  { name: "Google Analytics",    icon: "📈", level: 86, color: "#E37400" },
];

const PROJECTS = [
  { title: "NextDoor Daily Shop", desc: "Full-featured e-commerce app built with Next.js, TypeScript and Tailwind CSS. Includes cart, auth, filters and GA tracking.", tags: ["Next.js", "TypeScript", "Google Analytics"], emoji: "🛍️", color: "linear-gradient(135deg,#6C63FF,#3B3A8F)" },
  { title: "Daily Shop",          desc: "Responsive shopping web app with login, product filtering, cart sidebar and mobile bottom navigation.", tags: ["JavaScript", "HTML/CSS", "UI/UX"], emoji: "🏪", color: "linear-gradient(135deg,#FF6584,#A8336A)" },
  { title: "Android Shopping App", desc: "Native Android e-commerce application with Java. Features product listing, cart management and user authentication.", tags: ["Android", "Java", "UI/UX"], emoji: "📱", color: "linear-gradient(135deg,#3DDC84,#1A7A47)" },
  { title: "Data Analytics Dashboard", desc: "Python-powered analytics dashboard that visualises user behaviour, sales trends and KPIs using Pandas and Matplotlib.", tags: ["Python", "Data Science", "Analytics"], emoji: "📊", color: "linear-gradient(135deg,#43CBFF,#1A7AA0)" },
];

const WORDS = ["Android Developer", "JavaScript Engineer", "UI/UX Designer", "Python Developer", "Data Scientist", "Analytics Expert"];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [bars, setBars] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const word = WORDS[wordIdx];
    if (!deleting && displayed.length < word.length) {
      const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 90);
      return () => clearTimeout(t);
    }
    if (!deleting && displayed.length === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 50);
      return () => clearTimeout(t);
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIdx(i => (i + 1) % WORDS.length);
    }
  }, [displayed, deleting, wordIdx]);

  useEffect(() => {
    const obs = new IntersectionObserver(e => { if (e[0].isIntersecting) setBars(true); }, { threshold: 0.3 });
    const el = document.getElementById("skills");
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const NAV = ["home", "about", "skills", "projects", "contact"];

  return (
    <div style={{ background: "#fff", minHeight: "100vh", color: "#111827" }}>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.8)",
        backdropFilter: "blur(12px)",
        boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
        transition: "all 0.3s", padding: "0 24px", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: scrolled ? "1px solid #E5E7EB" : "none",
      }}>
        <div style={{ fontWeight: 900, fontSize: "20px", color: "#111827" }}>
          SRS<span style={{ color: "#6C63FF" }}>.</span>
        </div>
        <div className="hidden md:flex" style={{ gap: "32px" }}>
          {NAV.map(n => (
            <button key={n} onClick={() => scrollTo(n)}
              style={{ background: "none", border: "none", color: "#6B7280", fontSize: "14px", fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#6C63FF")}
              onMouseLeave={e => (e.currentTarget.style.color = "#6B7280")}>
              {n}
            </button>
          ))}
        </div>
        <button onClick={() => scrollTo("contact")} className="hidden md:block"
          style={{ background: "#6C63FF", border: "none", color: "#fff", padding: "10px 24px", borderRadius: "50px", fontWeight: 700, fontSize: "13px", cursor: "pointer" }}>
          Hire Me
        </button>
        <button onClick={() => setMenuOpen(o => !o)} className="md:hidden"
          style={{ background: "none", border: "none", color: "#111827", fontSize: "22px", cursor: "pointer" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: "64px", left: 0, right: 0, zIndex: 99,
          background: "rgba(255,255,255,0.98)", backdropFilter: "blur(16px)",
          padding: "24px", display: "flex", flexDirection: "column", gap: "20px",
          borderBottom: "1px solid #E5E7EB", boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        }}>
          {NAV.map(n => (
            <button key={n} onClick={() => scrollTo(n)}
              style={{ background: "none", border: "none", color: "#374151", fontSize: "16px", fontWeight: 700, cursor: "pointer", textAlign: "left", textTransform: "capitalize" }}>
              {n}
            </button>
          ))}
          <button onClick={() => scrollTo("contact")}
            style={{ background: "#6C63FF", border: "none", color: "#fff", padding: "12px", borderRadius: "12px", fontWeight: 700, cursor: "pointer" }}>
            Hire Me
          </button>
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        background: "linear-gradient(135deg, #ffffff 0%, #f5f5ff 50%, #fff0f5 100%)",
        padding: "80px 24px 40px", position: "relative", overflow: "hidden",
      }}>
        {/* Blobs */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: "500px", height: "500px", borderRadius: "50%", background: "rgba(108,99,255,0.06)", filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "5%", width: "350px", height: "350px", borderRadius: "50%", background: "rgba(255,101,132,0.05)", filter: "blur(60px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr auto", gap: "48px", alignItems: "center" }}>
          <div>
            <span style={{ display: "inline-block", background: "rgba(108,99,255,0.1)", color: "#6C63FF", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700, marginBottom: "20px" }}>
              👋 Available for work
            </span>
            <h1 style={{ fontSize: "clamp(36px,6vw,72px)", fontWeight: 900, lineHeight: 1.1, marginBottom: "16px", color: "#111827" }}>
              Hi, I&apos;m<br />
              <span className="grad-text">Sultana Razia<br />Sharmin</span>
            </h1>
            <div style={{ fontSize: "clamp(18px,2.5vw,26px)", fontWeight: 700, color: "#6B7280", marginBottom: "24px", minHeight: "36px" }}>
              <span style={{ color: "#6C63FF" }}>{displayed}</span>
              <span style={{ borderRight: "2px solid #6C63FF", marginLeft: "2px" }} />
            </div>
            <p style={{ color: "#6B7280", fontSize: "16px", lineHeight: 1.8, maxWidth: "520px", marginBottom: "36px" }}>
              I specialise in building clean, responsive, and accessible digital experiences using Android, JavaScript, Python, and modern web technologies. Passionate about data-driven design and analytics.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("projects")}
                style={{ background: "#6C63FF", border: "none", color: "#fff", padding: "14px 32px", borderRadius: "50px", fontWeight: 700, fontSize: "15px", cursor: "pointer", boxShadow: "0 8px 24px rgba(108,99,255,0.3)" }}>
                View My Work →
              </button>
              <button onClick={() => scrollTo("contact")}
                style={{ background: "transparent", border: "2px solid #E5E7EB", color: "#374151", padding: "14px 32px", borderRadius: "50px", fontWeight: 700, fontSize: "15px", cursor: "pointer" }}>
                Contact Me
              </button>
            </div>
            <div style={{ display: "flex", gap: "40px", marginTop: "48px", flexWrap: "wrap" }}>
              {[["3+", "Years Experience"], ["10+", "Projects Built"], ["6", "Tech Stacks"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontSize: "28px", fontWeight: 900, color: "#6C63FF" }}>{n}</div>
                  <div style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "2px" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Avatar */}
          <div className="floating hidden md:flex" style={{ alignItems: "center", justifyContent: "center" }}>
            <div style={{
              width: "260px", height: "260px", borderRadius: "50%",
              background: "linear-gradient(135deg,#6C63FF,#FF6584)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "110px", boxShadow: "0 20px 60px rgba(108,99,255,0.25)",
            }}>👩‍💻</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={{ background: "rgba(108,99,255,0.1)", color: "#6C63FF", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>About Me</span>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginTop: "16px", color: "#111827" }}>Who I <span className="grad-text">Am</span></h2>
            <p style={{ color: "#6B7280", marginTop: "12px" }}>Passionate developer with expertise across multiple disciplines</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "24px" }}>
            {[
              { icon: "🤖", title: "Android Developer", desc: "Building native Android applications with Java and Kotlin. Creating smooth, user-friendly mobile experiences." },
              { icon: "🎨", title: "UI/UX Designer", desc: "Designing clean and intuitive interfaces. Focused on accessibility, usability, and beautiful visual design." },
              { icon: "📊", title: "Data Scientist", desc: "Analysing data with Python, Pandas, and Matplotlib. Turning raw numbers into meaningful insights." },
              { icon: "📈", title: "Analytics Expert", desc: "Setting up and analysing Google Analytics. Tracking user behaviour to improve products and grow businesses." },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{
                background: "#fff", border: "1px solid #E5E7EB",
                borderRadius: "20px", padding: "32px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(108,99,255,0.12)"; e.currentTarget.style.borderColor = "#6C63FF"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#E5E7EB"; }}>
                <div style={{ fontSize: "40px", marginBottom: "16px" }}>{icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: "18px", marginBottom: "10px", color: "#111827" }}>{title}</h3>
                <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 24px", background: "#f9fafb" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={{ background: "rgba(108,99,255,0.1)", color: "#6C63FF", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>My Skills</span>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginTop: "16px", color: "#111827" }}>What I <span className="grad-text">Do Best</span></h2>
            <p style={{ color: "#6B7280", marginTop: "12px" }}>Technologies and tools I work with every day</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: "20px", marginBottom: "60px" }}>
            {SKILLS.map(s => (
              <div key={s.name} style={{
                background: "#fff", border: "1px solid #E5E7EB",
                borderRadius: "20px", padding: "28px 20px", textAlign: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${s.color}22`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)"; }}>
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>{s.icon}</div>
                <div style={{ fontWeight: 800, fontSize: "13px", marginBottom: "16px", color: "#111827" }}>{s.name}</div>
                <div style={{ background: "#F3F4F6", borderRadius: "50px", height: "8px", overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: "50px", background: s.color,
                    width: bars ? `${s.level}%` : "0%",
                    transition: "width 1.2s cubic-bezier(.4,0,.2,1)",
                  }} />
                </div>
                <div style={{ color: s.color, fontWeight: 800, fontSize: "13px", marginTop: "8px" }}>{s.level}%</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#9CA3AF", fontSize: "13px", marginBottom: "16px", fontWeight: 600, letterSpacing: "0.05em" }}>ALSO FAMILIAR WITH</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
              {["Kotlin", "React", "Next.js", "HTML/CSS", "Tailwind CSS", "Git", "Figma", "SQL", "Firebase", "Vercel"].map(t => (
                <span key={t} style={{
                  background: "#fff", border: "1px solid #E5E7EB",
                  color: "#374151", padding: "8px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 600,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={{ background: "rgba(108,99,255,0.1)", color: "#6C63FF", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>Portfolio</span>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginTop: "16px", color: "#111827" }}>Featured <span className="grad-text">Projects</span></h2>
            <p style={{ color: "#6B7280", marginTop: "12px" }}>A selection of my best work</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "24px" }}>
            {PROJECTS.map(p => (
              <div key={p.title} style={{
                background: "#fff", border: "1px solid #E5E7EB",
                borderRadius: "24px", overflow: "hidden",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)"; }}>
                <div style={{ background: p.color, padding: "40px 24px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "64px" }}>
                  {p.emoji}
                </div>
                <div style={{ padding: "24px" }}>
                  <h3 style={{ fontWeight: 800, fontSize: "18px", marginBottom: "10px", color: "#111827" }}>{p.title}</h3>
                  <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, marginBottom: "16px" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ background: "rgba(108,99,255,0.08)", color: "#6C63FF", padding: "4px 12px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 24px", background: "#f9fafb" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "rgba(108,99,255,0.1)", color: "#6C63FF", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>Contact</span>
          <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginTop: "16px", marginBottom: "12px", color: "#111827" }}>
            Let&apos;s Work <span className="grad-text">Together</span>
          </h2>
          <p style={{ color: "#6B7280", marginBottom: "48px", lineHeight: 1.7 }}>
            Have a project in mind? I&apos;d love to hear about it. Send me a message and I&apos;ll get back to you as soon as possible.
          </p>
          <form onSubmit={e => { e.preventDefault(); alert("Message sent! I will get back to you soon."); (e.target as HTMLFormElement).reset(); }}
            style={{ display: "flex", flexDirection: "column", gap: "16px", background: "#fff", padding: "40px", borderRadius: "24px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid #E5E7EB" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[["Name", "text", "Your name"], ["Email", "email", "your@email.com"]].map(([label, type, ph]) => (
                <div key={label} style={{ textAlign: "left" }}>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "8px" }}>{label}</label>
                  <input type={type} placeholder={ph} required
                    style={{ width: "100%", background: "#F9FAFB", border: "1px solid #E5E7EB", color: "#111827", padding: "14px 16px", borderRadius: "12px", fontSize: "14px", outline: "none" }}
                    onFocus={e => (e.target.style.borderColor = "#6C63FF")}
                    onBlur={e => (e.target.style.borderColor = "#E5E7EB")} />
                </div>
              ))}
            </div>
            <div style={{ textAlign: "left" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "8px" }}>Subject</label>
              <input type="text" placeholder="Project enquiry" required
                style={{ width: "100%", background: "#F9FAFB", border: "1px solid #E5E7EB", color: "#111827", padding: "14px 16px", borderRadius: "12px", fontSize: "14px", outline: "none" }}
                onFocus={e => (e.target.style.borderColor = "#6C63FF")}
                onBlur={e => (e.target.style.borderColor = "#E5E7EB")} />
            </div>
            <div style={{ textAlign: "left" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "8px" }}>Message</label>
              <textarea rows={5} placeholder="Tell me about your project..." required
                style={{ width: "100%", background: "#F9FAFB", border: "1px solid #E5E7EB", color: "#111827", padding: "14px 16px", borderRadius: "12px", fontSize: "14px", outline: "none", resize: "vertical" }}
                onFocus={e => (e.target.style.borderColor = "#6C63FF")}
                onBlur={e => (e.target.style.borderColor = "#E5E7EB")} />
            </div>
            <button type="submit" style={{ background: "linear-gradient(135deg,#6C63FF,#FF6584)", border: "none", color: "#fff", padding: "16px", borderRadius: "14px", fontWeight: 800, fontSize: "16px", cursor: "pointer", boxShadow: "0 8px 24px rgba(108,99,255,0.3)" }}>
              Send Message →
            </button>
          </form>

          <div style={{ marginTop: "40px", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            {[["📧", "Email", "sultanaraziarinti@gmail.com"], ["💼", "LinkedIn", "linkedin.com/in/sultana"], ["🐙", "GitHub", "github.com/sultanaraziarinti-source"]].map(([icon, label, val]) => (
              <div key={label} style={{
                background: "#fff", border: "1px solid #E5E7EB",
                borderRadius: "14px", padding: "16px 20px", textAlign: "left", minWidth: "160px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}>
                <div style={{ fontSize: "24px", marginBottom: "6px" }}>{icon}</div>
                <div style={{ fontSize: "11px", color: "#9CA3AF", fontWeight: 700, marginBottom: "2px" }}>{label}</div>
                <div style={{ fontSize: "12px", color: "#374151", fontWeight: 600 }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#111827", padding: "40px 24px", textAlign: "center" }}>
        <div style={{ fontWeight: 900, fontSize: "20px", color: "#fff", marginBottom: "8px" }}>
          SRS<span style={{ color: "#6C63FF" }}>.</span>
        </div>
        <p style={{ color: "#6B7280", fontSize: "13px" }}>© 2025 Sultana Razia Sharmin. All rights reserved.</p>
      </footer>
    </div>
  );
}
