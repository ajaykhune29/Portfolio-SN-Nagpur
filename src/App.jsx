import { useState, useEffect, useRef } from "react";

/* ================= EDIT YOUR DETAILS HERE ================= */
const DATA = {
  name: "SN Datarkar",
  initials: "SD",
  // Put your LinkedIn photo URL here (right-click photo > Copy image address)
  // OR save the photo as public/profile.jpg and keep "/profile.jpg"
  photo: "/profile.jpg",
  roles: ["Software Developer", "React Engineer", "Problem Solver", "Tech Enthusiast"],
  tagline: "I build clean, fast and useful digital products.",
  about:
    "I am a technology professional who loves building clean, fast and useful digital products. I enjoy learning new tools, solving real problems with code and collaborating with great people.",
  email: "sndatarkar@gmail.com",
  linkedin: "https://www.linkedin.com/in/sndatarkar/",
  location: "India",
  skills: [
    { n: "JavaScript", v: 85 },
    { n: "React JS", v: 80 },
    { n: "Tailwind CSS", v: 85 },
    { n: "HTML / CSS", v: 90 },
    { n: "Node.js", v: 65 },
    { n: "Git & GitHub", v: 75 },
  ],
  experience: [
    { role: "Your Latest Role", org: "Company Name", time: "2023 - Present", desc: "Describe what you built and the impact you made." },
    { role: "Previous Role", org: "Company Name", time: "2020 - 2023", desc: "Describe your responsibilities and achievements." },
  ],
  projects: [
    { title: "Project One", desc: "A web application built with React and Tailwind CSS.", tech: ["React", "Tailwind"] },
    { title: "Project Two", desc: "A REST API driven dashboard with a clean UI.", tech: ["Node", "API"] },
    { title: "Project Three", desc: "A responsive portfolio / landing page.", tech: ["HTML", "CSS", "JS"] },
    { title: "Project Four", desc: "A data visualisation tool with charts.", tech: ["React", "Charts"] },
  ],
};

const PAGES = ["home", "about", "projects", "contact"];
const LABEL = { home: "Home", about: "About", projects: "Projects", contact: "Get in Touch" };

/* ================= Helpers ================= */
function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(w.slice(0, text.length + 1));
          if (text.length + 1 === w.length) setTimeout(() => setDel(true), 1200);
        } else {
          setText(w.slice(0, text.length - 1));
          if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
        }
      },
      del ? 40 : 90
    );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

function Avatar({ size = "w-48 h-48" }) {
  const [err, setErr] = useState(false);
  return (
    <div className={`relative ${size} shrink-0`}>
      <div className="spin absolute -inset-2 rounded-full border-2 border-dashed border-cyan-400/60" />
      <div className="absolute -inset-4 rounded-full border border-emerald-400/30 animate-pulse" />
      <div className="w-full h-full rounded-full overflow-hidden border-2 border-cyan-400 bg-slate-900 flex items-center justify-center shadow-lg shadow-cyan-500/30">
        {!err ? (
          <img src={DATA.photo} alt={DATA.name} onError={() => setErr(true)} className="w-full h-full object-cover" />
        ) : (
          <span className="text-5xl font-bold text-cyan-400">{DATA.initials}</span>
        )}
      </div>
    </div>
  );
}

function Rain() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    let id, drops;
    const init = () => {
      c.width = c.offsetWidth; c.height = c.offsetHeight;
      drops = Array(Math.floor(c.width / 18)).fill(0).map(() => Math.random() * -50);
    };
    init();
    const draw = () => {
      ctx.fillStyle = "rgba(2,6,23,0.1)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(52,211,153,0.5)";
      ctx.font = "14px monospace";
      drops.forEach((y, x) => {
        ctx.fillText(Math.random() > 0.5 ? "1" : "0", x * 18, y * 18);
        drops[x] = y * 18 > c.height && Math.random() > 0.975 ? 0 : y + 0.5;
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", init);
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", init); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full opacity-30" />;
}

const Title = ({ cmd, children }) => (
  <div className="mb-10">
    <p className="text-emerald-400 text-sm">$ {cmd}</p>
    <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
      {children}<span className="blink text-cyan-400">_</span>
    </h2>
  </div>
);

/* ================= Pages ================= */
function Home({ go }) {
  const typed = useTyping(DATA.roles);
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      <Rain />
      <div className="scan absolute left-0 w-full h-px bg-cyan-400/50" />
      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-24 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="text-center md:text-left">
          <p className="text-emerald-400">&gt; Hello, world. I am</p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white glitch mt-2">{DATA.name}</h1>
          <p className="mt-5 text-xl md:text-2xl">
            <span className="text-slate-500">const role = "</span>
            <span className="text-cyan-400">{typed}</span>
            <span className="blink text-cyan-400">|</span>
            <span className="text-slate-500">";</span>
          </p>
          <p className="mt-4 text-slate-400 max-w-md">{DATA.tagline}</p>
          <div className="mt-8 flex gap-4 justify-center md:justify-start flex-wrap">
            <button onClick={() => go("projects")} className="px-6 py-3 bg-cyan-400 text-slate-950 font-bold hover:bg-emerald-400 transition">View Projects</button>
            <button onClick={() => go("contact")} className="px-6 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition">Get in Touch</button>
          </div>
        </div>
        <div className="float"><Avatar /></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="max-w-5xl mx-auto px-5 pt-32 pb-20">
      <Title cmd="whoami">About Me</Title>
      <div className="grid md:grid-cols-3 gap-10">
        <div className="flex flex-col items-center gap-6">
          <Avatar size="w-40 h-40" />
          <div className="text-sm text-slate-400 space-y-1 text-center">
            <p><span className="text-emerald-400">name:</span> {DATA.name}</p>
            <p><span className="text-emerald-400">location:</span> {DATA.location}</p>
            <p><span className="text-emerald-400">status:</span> open_to_work</p>
          </div>
        </div>
        <div className="md:col-span-2 space-y-10">
          <div className="border border-cyan-400/30 bg-cyan-400/5 p-6 hover:border-cyan-400 transition">
            <p className="text-slate-300 leading-relaxed">{DATA.about}</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4"><span className="text-emerald-400">// </span>Skills</h3>
            <div className="space-y-4">
              {DATA.skills.map((s) => (
                <div key={s.n}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300">{s.n}</span>
                    <span className="text-cyan-400">{s.v}%</span>
                  </div>
                  <div className="h-2 bg-slate-800">
                    <div className="bar h-2 bg-gradient-to-r from-cyan-400 to-emerald-400" style={{ "--w": `${s.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4"><span className="text-emerald-400">// </span>Experience</h3>
            <div className="border-l border-cyan-400/40 pl-6 space-y-8">
              {DATA.experience.map((e) => (
                <div key={e.role} className="relative">
                  <span className="absolute -left-[31px] top-1.5 w-3 h-3 bg-cyan-400 animate-pulse" />
                  <h4 className="font-bold text-white">{e.role} <span className="text-cyan-400">@ {e.org}</span></h4>
                  <p className="text-xs text-slate-500">{e.time}</p>
                  <p className="text-slate-400 mt-2 text-sm">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="max-w-5xl mx-auto px-5 pt-32 pb-20">
      <Title cmd="ls ./projects">Projects</Title>
      <div className="grid md:grid-cols-2 gap-6">
        {DATA.projects.map((p, i) => (
          <div key={p.title} className="group border border-cyan-400/30 bg-slate-900/60 p-6 hover:border-emerald-400 hover:-translate-y-2 hover:shadow-lg hover:shadow-emerald-500/20 transition duration-300">
            <div className="flex justify-between text-xs text-slate-500 mb-3">
              <span>0{i + 1}</span><span className="text-emerald-400">&lt;/&gt;</span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition">{p.title}</h3>
            <p className="text-slate-400 text-sm mt-2">{p.desc}</p>
            <div className="flex gap-2 mt-4 flex-wrap">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 bg-cyan-400/10 text-cyan-400 border border-cyan-400/30">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: "", msg: "" });
  const send = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${DATA.email}?subject=Portfolio message from ${encodeURIComponent(f.name)}&body=${encodeURIComponent(f.msg)}`;
  };
  const input = "w-full bg-slate-900 border border-cyan-400/30 focus:border-emerald-400 outline-none px-4 py-3 text-white transition";
  return (
    <section className="max-w-3xl mx-auto px-5 pt-32 pb-20">
      <Title cmd="./contact.sh">Get in Touch</Title>
      <div className="border border-cyan-400/30 bg-slate-900/60 p-6 mb-8 text-sm">
        <p className="text-slate-500">&gt; Let's build something together.</p>
        <p className="mt-3"><span className="text-emerald-400">email:</span> <a className="text-cyan-400 hover:underline" href={`mailto:${DATA.email}`}>{DATA.email}</a></p>
        <p><span className="text-emerald-400">linkedin:</span> <a className="text-cyan-400 hover:underline" href={DATA.linkedin} target="_blank" rel="noreferrer">/in/sndatarkar</a></p>
      </div>
      <form onSubmit={send} className="space-y-4">
        <input required className={input} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <textarea required rows="5" className={input} placeholder="Your message" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
        <button className="px-8 py-3 bg-cyan-400 text-slate-950 font-bold hover:bg-emerald-400 transition">Send Message →</button>
      </form>
    </section>
  );
}

/* ================= App ================= */
export default function App() {
  const [page, setPage] = useState("home");
  const [open, setOpen] = useState(false);
  const go = (p) => { setPage(p); setOpen(false); window.scrollTo(0, 0); };
  const View = { home: <Home go={go} />, about: <About />, projects: <Projects />, contact: <Contact /> }[page];

  return (
    <div className="bg-slate-950 text-white min-h-screen font-mono">
      <style>{`
        @keyframes blink{50%{opacity:0}} .blink{animation:blink 1s steps(1) infinite}
        @keyframes scan{0%{top:0}100%{top:100%}} .scan{animation:scan 5s linear infinite}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}} .float{animation:float 4s ease-in-out infinite}
        @keyframes spin{to{transform:rotate(360deg)}} .spin{animation:spin 14s linear infinite}
        @keyframes fade{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}} .fade{animation:fade .6s ease both}
        @keyframes grow{from{width:0}to{width:var(--w)}} .bar{animation:grow 1.4s ease-out both}
        @keyframes g{0%{text-shadow:3px 0 #22d3ee,-3px 0 #34d399}50%{text-shadow:-3px 0 #22d3ee,3px 0 #34d399}100%{text-shadow:none}}
        .glitch:hover{animation:g .3s steps(2) 2}
        .grid-bg{background-image:linear-gradient(#22d3ee14 1px,transparent 1px),linear-gradient(90deg,#22d3ee14 1px,transparent 1px);background-size:40px 40px}
      `}</style>

      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/85 backdrop-blur border-b border-cyan-400/20">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-5 py-3">
          <button onClick={() => go("home")} className="flex items-center gap-3 font-bold">
            <span className="w-9 h-9 rounded-full overflow-hidden border border-cyan-400 flex items-center justify-center text-cyan-400 text-xs bg-slate-900">
              <NavPic />
            </span>
            <span className="text-cyan-400">&lt;{DATA.name.split(" ")[0]} /&gt;</span>
          </button>
          <nav className="hidden md:flex gap-2 text-sm">
            {PAGES.map((p) => (
              <button key={p} onClick={() => go(p)}
                className={`px-4 py-2 transition ${page === p ? "text-slate-950 bg-cyan-400" : "text-slate-400 hover:text-cyan-400"}`}>
                {LABEL[p]}
              </button>
            ))}
          </nav>
          <button className="md:hidden text-cyan-400 text-2xl" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        </div>
        {open && (
          <nav className="md:hidden flex flex-col border-t border-cyan-400/20 bg-slate-950">
            {PAGES.map((p) => (
              <button key={p} onClick={() => go(p)} className={`text-left px-5 py-3 ${page === p ? "text-cyan-400" : "text-slate-400"}`}>
                &gt; {LABEL[p]}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main key={page} className="fade">{View}</main>

      <footer className="text-center text-slate-600 text-sm py-8 border-t border-cyan-400/10">
        © {new Date().getFullYear()} {DATA.name} · Built with React & Tailwind
      </footer>
    </div>
  );
}

function NavPic() {
  const [err, setErr] = useState(false);
  return err ? <span>{DATA.initials}</span> : <img src={DATA.photo} alt="" onError={() => setErr(true)} className="w-full h-full object-cover" />;
}