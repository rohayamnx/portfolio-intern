import React, { useEffect, useRef, useState } from "react";

/* ====== EDIT YOUR DETAILS HERE (sample data) ====== */
const profile = {
  name: "Aisyah Rahman",
  title: "Final-year IT Student",
  school: "Bachelor of Information Technology, Universiti Example",
  graduation: "Graduating July 2027",
  summary:
    "I enjoy turning ideas into simple, useful apps. I'm a quick learner, a reliable teammate, and I'm looking for an internship where I can help build real products and keep growing.",
  email: "aisyah.rahman@email.com",
  phone: "+60 12-345 6789",
  location: "Kuala Lumpur, Malaysia",
  linkedin: "linkedin.com/in/aisyah-rahman",
  github: "github.com/aisyah-rahman",
};

const highlights = [
  { value: "3.7", label: "CGPA (out of 4.0)" },
  { value: "6", label: "Projects completed" },
  { value: "1", label: "Internship / work experience" },
  { value: "3", label: "Certificates earned" },
];

const skills = [
  { group: "Build things", items: ["HTML & CSS", "JavaScript", "React", "Python", "SQL"] },
  { group: "Work with data", items: ["MySQL", "Excel", "Power BI"] },
  { group: "Work with people", items: ["Teamwork", "Communication", "Problem solving", "Time management"] },
  { group: "Tools I use", items: ["Git & GitHub", "Figma", "VS Code", "Microsoft Office"] },
];

const projects = [
  {
    emoji: "🎓",
    name: "Campus Event Finder",
    what: "A website that helps students find and sign up for campus events in one place.",
    role: "Team of 4 · I built the sign-up page and the database.",
    result: "Used by 120+ students during a pilot week.",
    tags: ["React", "Node.js", "MySQL"],
  },
  {
    emoji: "📊",
    name: "Small Shop Sales Tracker",
    what: "A simple dashboard that shows a small shop's daily sales in easy charts.",
    role: "Solo project · Designed and built everything.",
    result: "Saves the owner about 1 hour of manual work each day.",
    tags: ["Python", "Power BI", "Excel"],
  },
  {
    emoji: "📱",
    name: "Study Buddy App",
    what: "A mobile-friendly app with a study timer and to-do list for exam season.",
    role: "Pair project · I designed the screens and tested with users.",
    result: "Scored 92% in the course project.",
    tags: ["Figma", "JavaScript", "HTML & CSS"],
  },
];

const timeline = [
  {
    when: "Jun – Aug 2026",
    what: "IT Intern, Example Tech Sdn Bhd",
    detail: "Helped fix website bugs, tested new features, and wrote simple user guides.",
  },
  {
    when: "2025",
    what: "Hackathon – Top 5 finalist",
    detail: "Built a food-waste tracking app with a team of 4 in 24 hours.",
  },
  {
    when: "2024 – now",
    what: "Member, University Coding Club",
    detail: "Helps first-year students learn the basics of programming.",
  },
];

const certs = ["Google IT Support Certificate", "Meta Front-End Developer (Coursera)", "SQL for Data Analysis"];

/* ====== Matrix rain background (canvas) ====== */
function MatrixRain({ theme }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const chars = "アイウエオカキクケコサシスセソタチツテナニヌネ0123456789{}<>/=;ABCDEFXYZ".split("");
    const size = 16;
    let w, h, cols, drops, raf, last = 0;
    const light = theme === "light";
    const bg = light ? "255, 255, 255" : "2, 8, 5";
    const head = light ? "#0b7a3e" : "#d6ffe6";
    const trail = light ? "#3fbf7a" : "#13c26b";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = `rgb(${bg})`;
      ctx.fillRect(0, 0, w, h);
      cols = Math.ceil(w / size);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    };

    const draw = (t) => {
      if (!reduce) raf = requestAnimationFrame(draw);
      if (t - last < 45) return; // ~22 fps, calm and light on the CPU
      last = t;
      ctx.fillStyle = `rgba(${bg}, 0.12)`;
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${size}px "JetBrains Mono", monospace`;
      for (let i = 0; i < cols; i++) {
        const y = drops[i] * size;
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = head; // bright head
        ctx.fillText(ch, i * size, y);
        ctx.fillStyle = trail; // trail
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, y - size);
        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduce) {
      for (let k = 0; k < 40; k++) draw(k * 100); // one still frame
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }
    const onVis = () => {
      if (reduce) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [theme]);
  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}

/* ====== Small helper: fade/slide in when scrolled into view ====== */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${show ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ====== Counting-up number ====== */
function CountUp({ value }) {
  const [text, setText] = useState("0");
  const ref = useRef(null);
  useEffect(() => {
    const target = parseFloat(value);
    const decimals = String(value).includes(".") ? 1 : 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1200;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setText((target * eased).toFixed(decimals));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{text}</span>;
}

/* ====== Typing animation for the role line ====== */
function Typing({ words }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const t = setTimeout(
      () => {
        if (!del && n < w.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setI((i + 1) % words.length);
        }
      },
      !del && n === w.length ? 1400 : del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [n, del, i, words]);
  return (
    <span className="typing">
      {words[i].slice(0, n)}
      <span className="caret" />
    </span>
  );
}

function SectionTitle({ kicker, children }) {
  return (
    <Reveal>
      <p className="kicker">{kicker}</p>
      <h2>{children}</h2>
    </Reveal>
  );
}

export default function App() {
  const [copied, setCopied] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const copy = async (label, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  };
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <MatrixRain theme={theme} />
      <div className="veil" aria-hidden="true" />

      <header className="nav">
        <strong className="logo">{profile.name.split(" ")[0]}.</strong>
        <div className="nav-right">
        <nav>
          {[
            ["about", "About"],
            ["projects", "Projects"],
            ["skills", "Skills"],
            ["experience", "Experience"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <span key={theme}>{theme === "dark" ? "☀️" : "🌙"}</span>
        </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-text">
            <p className="hello">
              Hi, I'm <span className="wave">👋</span>
            </p>
            <h1>{profile.name}</h1>
            <p className="role">
              <Typing words={[profile.title, "Problem Solver", "Open to Internships"]} />
            </p>
            <p className="lead">{profile.summary}</p>
            <div className="cta">
              <button className="btn primary" onClick={() => go("contact")}>
                Contact me
              </button>
              <button className="btn ghost" onClick={() => go("projects")}>
                See my work
              </button>
            </div>
            <p className="badge">
              <span className="dot" /> Available for internship · {profile.graduation}
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="term">
              <div className="term-bar">
                <i /><i /><i />
                <span>about-me.sh</span>
              </div>
              <div className="term-body">
                <p className="l1"><em>$</em> whoami</p>
                <p className="l2">{profile.name}</p>
                <p className="l3"><em>$</em> status</p>
                <p className="l4">✔ Open to internships</p>
                <p className="l5"><em>$</em> strengths</p>
                <p className="l6">Web · Data · Teamwork</p>
                <p className="l7"><em>$</em> <span className="caret" /></p>
              </div>
            </div>
          </div>
        </section>

        {/* AT A GLANCE */}
        <section className="glance">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 100} className="stat">
              <b>
                <CountUp value={h.value} />
              </b>
              <span>{h.label}</span>
            </Reveal>
          ))}
        </section>

        {/* ABOUT */}
        <section id="about">
          <SectionTitle kicker="Quick summary">About me</SectionTitle>
          <div className="grid2">
            <Reveal className="card">
              <h3>🎓 Education</h3>
              <p>{profile.school}</p>
              <p className="muted">{profile.graduation}</p>
            </Reveal>
            <Reveal className="card" delay={120}>
              <h3>🏅 Certificates</h3>
              <ul className="tick">
                {certs.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <SectionTitle kicker="What I've built">Projects</SectionTitle>
          <div className="grid3">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 120} className="card project">
                <div className="emoji">{p.emoji}</div>
                <h3>{p.name}</h3>
                <p>{p.what}</p>
                <p className="muted">{p.role}</p>
                <p className="result">✔ {p.result}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <SectionTitle kicker="What I can do">Skills</SectionTitle>
          <div className="grid2">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 100} className="card">
                <h3>{s.group}</h3>
                <div className="pills">
                  {s.items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <SectionTitle kicker="My journey">Experience &amp; activities</SectionTitle>
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.what} delay={i * 120} className="tl-item">
                <span className="tl-dot" />
                <p className="when">{t.when}</p>
                <h3>{t.what}</h3>
                <p>{t.detail}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <Reveal className="contact-card">
            <h2>Let's talk 🙂</h2>
            <p>I'd love to hear about internship or entry-level opportunities.</p>
            <div className="contact-list">
              {[
                ["email", "✉️ Email", profile.email],
                ["phone", "📞 Phone", profile.phone],
                ["linkedin", "💼 LinkedIn", profile.linkedin],
                ["github", "💻 GitHub", profile.github],
              ].map(([k, label, val]) => (
                <button key={k} className="contact-row" onClick={() => copy(k, val)}>
                  <span>{label}</span>
                  <b>{val}</b>
                  <em>{copied === k ? "Copied!" : "Tap to copy"}</em>
                </button>
              ))}
            </div>
            <p className="muted">📍 {profile.location}</p>
          </Reveal>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name} · Built with React</footer>
    </>
  );
}
