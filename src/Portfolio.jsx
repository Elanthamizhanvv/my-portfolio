import { useState, useEffect, useRef } from "react"
import * as THREE from "three"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import {
  Mail, ExternalLink, X, ChevronDown,
  Code2, Database, Globe, Terminal, Briefcase,
  GraduationCap, MapPin, Star, Send, Download, Menu, Award
} from "lucide-react"

/* ─────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:#050508}
::-webkit-scrollbar-thumb{background:linear-gradient(#00e5ff,#7c3aed);border-radius:2px}

:root{
  --bg:#050508;--surf:#0d0d14;--card:#111118;
  --b:rgba(255,255,255,0.06);--b2:rgba(255,255,255,0.1);
  --c1:#00e5ff;--c2:#7c3aed;--c3:#f59e0b;
  --tx:#e2e8f0;--mt:#64748b;
  --fd:'Syne',sans-serif;--fm:'JetBrains Mono',monospace;
}
.lm{
  --bg:#f0f2ff;--surf:#fff;--card:#f8f8ff;
  --b:rgba(0,0,0,0.07);--b2:rgba(0,0,0,0.12);
  --c1:#0891b2;--c2:#7c3aed;--c3:#d97706;
  --tx:#0f172a;--mt:#475569;
}

body{background:var(--bg);color:var(--tx);font-family:var(--fd)}

/* Cursor */
.cur-dot{
  width:8px;height:8px;background:var(--c1);border-radius:50%;
  position:fixed;pointer-events:none;z-index:9999;
  transform:translate(-50%,-50%);transition:transform .1s,width .2s,height .2s;
}
.cur-ring{
  width:36px;height:36px;border:1px solid rgba(0,229,255,.45);border-radius:50%;
  position:fixed;pointer-events:none;z-index:9998;
  transform:translate(-50%,-50%);transition:width .2s,height .2s;
}

/* Loading */
@keyframes ld{from{width:0}to{width:100%}}
@keyframes fo{to{opacity:0;visibility:hidden}}
.load-bar-fill{height:100%;background:linear-gradient(90deg,var(--c1),var(--c2));animation:ld 2s ease forwards}

/* Animations */
@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes gx{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes rotSlow{to{transform:rotate(360deg)}}
@keyframes pulseRing{0%{transform:scale(.8);opacity:.8}100%{transform:scale(2);opacity:0}}
@keyframes scanline{0%{top:-10%}100%{top:110%}}

/* Utility */
.au{animation:fadeUp .7s ease forwards}
.d1{animation-delay:.1s;opacity:0}
.d2{animation-delay:.2s;opacity:0}
.d3{animation-delay:.3s;opacity:0}
.d4{animation-delay:.4s;opacity:0}
.d5{animation-delay:.55s;opacity:0}

.sr{opacity:0;transform:translateY(36px);transition:opacity .8s ease,transform .85s cubic-bezier(.16,1,.3,1)}
.sr.vis{opacity:1;transform:translateY(0)}

.gtxt{
  background:linear-gradient(135deg,var(--c1) 0%,var(--c2) 50%,var(--c3) 100%);
  background-size:200% 200%;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  animation:gx 4s ease infinite;
}

.glass{
  background:rgba(255,255,255,0.035);
  backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border:1px solid var(--b);border-radius:16px;
}

/* Buttons */
.btn-p{
  background:linear-gradient(135deg,var(--c1),var(--c2));
  color:#fff;border:none;padding:11px 26px;border-radius:8px;
  cursor:pointer;font-family:var(--fm);font-size:.82rem;letter-spacing:.04em;
  transition:all .3s;position:relative;overflow:hidden;
}
.btn-p::before{
  content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);
  transition:left .5s;
}
.btn-p:hover::before{left:100%}
.btn-p:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,229,255,.25)}

.btn-o{
  background:transparent;color:var(--c1);border:1px solid var(--c1);
  padding:11px 26px;border-radius:8px;cursor:pointer;
  font-family:var(--fm);font-size:.82rem;letter-spacing:.04em;transition:all .3s;
}
.btn-o:hover{background:rgba(0,229,255,.08);transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,229,255,.12)}

/* Nav */
.nl{
  color:var(--mt);font-family:var(--fm);font-size:.78rem;letter-spacing:.06em;
  text-transform:uppercase;text-decoration:none;transition:color .3s;position:relative;padding-bottom:4px;
}
.nl::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--c1);transition:width .3s}
.nl:hover,.nl.act{color:var(--c1)}
.nl:hover::after,.nl.act::after{width:100%}

/* Skill bar */
.sb{height:3px;background:rgba(255,255,255,.08);border-radius:2px;overflow:hidden;margin-top:6px}
.sf{height:100%;background:linear-gradient(90deg,var(--c1),var(--c2));border-radius:2px;transition:width 1.6s cubic-bezier(.16,1,.3,1)}

/* Project card */
.pc{transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s;cursor:pointer}
.pc:hover{transform:translateY(-8px) scale(1.015);box-shadow:0 24px 60px rgba(0,229,255,.1)}

/* Tag */
.tg{
  display:inline-block;padding:3px 10px;border-radius:4px;
  font-size:.65rem;font-family:var(--fm);letter-spacing:.04em;
}

/* Modal */
.mo{
  position:fixed;inset:0;background:rgba(0,0,0,.88);
  backdrop-filter:blur(10px);z-index:2000;
  display:flex;align-items:center;justify-content:center;padding:20px;
}
.mc{
  max-width:620px;width:100%;max-height:85vh;overflow-y:auto;
  border-radius:16px;padding:32px;
  background:#111118;border:1px solid rgba(0,229,255,.14);
}
.mc::-webkit-scrollbar{width:2px}

/* Section label */
.sl{font-family:var(--fm);font-size:.72rem;color:var(--c1);letter-spacing:.16em;text-transform:uppercase}

/* Timeline line */
.tl-line{position:absolute;left:15px;top:8px;bottom:8px;width:1px;background:linear-gradient(to bottom,var(--c1),var(--c2),transparent)}

/* Scanline effect */
.scanline{
  position:absolute;left:0;right:0;height:2px;
  background:linear-gradient(90deg,transparent,rgba(0,229,255,.15),transparent);
  animation:scanline 4s linear infinite;pointer-events:none;
}
`

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const TYPING = ["Full Stack Developer","Problem Solver","UI/UX Enthusiast","CS Engineer","Web Craftsman"]

const SKILLS = {
  Languages:[{n:"JavaScript",v:80},{n:"Python",v:75},{n:"Java",v:70},{n:"C",v:65},{n:"PHP",v:62}],
  Web:[{n:"HTML/CSS",v:90},{n:"React.js",v:40},{n:"Node.js",v:30}],
  Database:[{n:"MySQL",v:75}],
  Tools:[{n:"Git/GitHub",v:78},{n:"VS Code",v:92}],
}

const PROJECTS = [
  {
    id:1,title:"Movie Ticket Booking System",cat:"Web",
    emoji:"🎬",color:"#00e5ff",
    desc:"Full-stack booking platform with interactive seat selection, real-time availability and secure database-backed reservations.",
    long:"A comprehensive movie ticket booking system built with PHP & MySQL backend. Features an interactive seat map with real-time status, dynamic scheduling, user booking history, and an admin dashboard for managing movies and showtimes.",
    tech:["HTML","CSS","JavaScript","PHP","MySQL"],
    features:["Interactive seat selection grid","Real-time availability tracking","Database-driven scheduling","Admin movie management panel","Booking confirmation & receipts"],
  },
  {
    id:2,title:"College Website Portal",cat:"Web",
    emoji:"🏛️",color:"#7c3aed",
    desc:"Multi-role academic portal with secure JWT auth, form validation, event management and full backend integration.",
    long:"A full-featured college portal supporting student, faculty and admin roles. Implements secure session management, comprehensive form validation, event announcements, notice board, and a backend API layer handling all institutional data flows.",
    tech:["HTML","CSS","JavaScript","PHP","MySQL"],
    features:["Multi-role login & authentication","Client-side & server-side validation","Event & notice management","Backend REST integration","Fully responsive design"],
  },
]

const TIMELINE = [
  {yr:"2023",title:"B.E. CSE Begins",sub:"Hindusthan Institute of Technology",c:"#00e5ff",em:"🎓"},
  {yr:"2024",title:"Core DSA & OOP",sub:"Mastered C, Java & Python fundamentals",c:"#7c3aed",em:"💡"},
  {yr:"2025",title:"Full Stack Internship",sub:"Cognifyz Technologies",c:"#f59e0b",em:"💼"},
  {yr:"2025",title:"Project: Movie Booking",sub:"Personal Full Stack Project",c:"#00e5ff",em:"🎬"},
  {yr:"2025",title:"College Portal",sub:"Academic Web Project",c:"#7c3aed",em:"🏛️"},
  {yr:"2027",title:"Graduation (Expected)",sub:"B.E. Computer Science",c:"#f59e0b",em:"🚀"},
]

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function Portfolio() {
  const [dark, setDark] = useState(true)
  const [loading, setLoading] = useState(true)
  const [loadPct, setLoadPct] = useState(0)
  const [nav, setNav] = useState(false)
  const [active, setActive] = useState("home")
  const [charIdx, setCharIdx] = useState(0)
  const [tIdx, setTIdx] = useState(0)
  const [del, setDel] = useState(false)
  const [typed, setTyped] = useState("")
  const [skillsVis, setSkillsVis] = useState(false)
  const [filter, setFilter] = useState("All")
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({name:"",email:"",msg:""})
  const [sent, setSent] = useState(false)
  const [contactError, setContactError] = useState("")

  const downloadResume = () => {
    const link = document.createElement("a")
    link.href = "/resume 1.pdf"
    link.download = "Elanthamizhan_Resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const canvasRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const skillRef = useRef(null)

  /* ── Google Fonts ── */
  useEffect(() => {
    const l = document.createElement("link")
    l.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap"
    l.rel = "stylesheet"
    document.head.appendChild(l)
    return () => document.head.removeChild(l)
  }, [])

  /* ── Loading ── */
  useEffect(() => {
    const iv = setInterval(() => setLoadPct(p => Math.min(p + Math.random() * 18, 100)), 120)
    const t = setTimeout(() => { setLoading(false); clearInterval(iv) }, 2400)
    return () => { clearTimeout(t); clearInterval(iv) }
  }, [])

  /* ── Custom cursor ── */
  useEffect(() => {
    let rx = 0, ry = 0, x = 0, y = 0
    const onMove = e => {
      x = e.clientX; y = e.clientY
      if (dotRef.current) { dotRef.current.style.left = x + "px"; dotRef.current.style.top = y + "px" }
    }
    let af; const loop = () => {
      rx += (x - rx) * 0.28; ry += (y - ry) * 0.28
      if (ringRef.current) { ringRef.current.style.left = rx + "px"; ringRef.current.style.top = ry + "px" }
      af = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener("mousemove", onMove)
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(af) }
  }, [])

  /* ── Three.js Particle Field ── */
  useEffect(() => {
    if (!canvasRef.current || loading) return
    const canvas = canvasRef.current
    const W = canvas.offsetWidth, H = canvas.offsetHeight
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    renderer.setClearColor(0x000000, 0)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, W / H, 0.1, 1000)
    camera.position.z = 4

    /* Particles */
    const N = 3500
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const palette = [new THREE.Color("#00e5ff"), new THREE.Color("#7c3aed"), new THREE.Color("#f59e0b"), new THREE.Color("#ffffff")]
    for (let i = 0; i < N; i++) {
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(Math.random() * 2 - 1)
      const r = 1.8 + Math.random() * 3.5
      pos[i*3] = r * Math.sin(ph) * Math.cos(th)
      pos[i*3+1] = r * Math.sin(ph) * Math.sin(th)
      pos[i*3+2] = r * Math.cos(ph)
      const c = palette[Math.floor(Math.random() * palette.length)]
      col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3))
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3))
    const mat = new THREE.PointsMaterial({ size: 0.013, vertexColors: true, transparent: true, opacity: 0.75 })
    const pts = new THREE.Points(geo, mat)
    scene.add(pts)

    /* Torus rings */
    const mkTorus = (r, c, rx, ry, op) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.007, 16, 120),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op })
      )
      m.rotation.x = rx; m.rotation.y = ry; scene.add(m); return m
    }
    const t1 = mkTorus(1.3, 0x00e5ff, 0, 0, 0.12)
    const t2 = mkTorus(1.8, 0x7c3aed, Math.PI/3, Math.PI/4, 0.08)
    const t3 = mkTorus(2.2, 0xf59e0b, Math.PI/5, -Math.PI/3, 0.05)

    /* Mouse parallax */
    let mx = 0, my = 0
    const onMov = e => { mx = (e.clientX/window.innerWidth-.5)*2; my = -(e.clientY/window.innerHeight-.5)*2 }
    window.addEventListener("mousemove", onMov)

    let af
    const tick = () => {
      af = requestAnimationFrame(tick)
      pts.rotation.y += 0.0007; pts.rotation.x += 0.0003
      t1.rotation.z += 0.0018; t1.rotation.x += 0.0009
      t2.rotation.z -= 0.001; t2.rotation.y += 0.0015
      t3.rotation.x += 0.0008; t3.rotation.z += 0.0006
      camera.position.x += (mx * 0.35 - camera.position.x) * 0.04
      camera.position.y += (my * 0.35 - camera.position.y) * 0.04
      camera.lookAt(scene.position)
      renderer.render(scene, camera)
    }
    tick()

    const onResize = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    }
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(af); window.removeEventListener("mousemove", onMov)
      window.removeEventListener("resize", onResize); renderer.dispose()
    }
  }, [loading])

  /* ── Typing effect ── */
  useEffect(() => {
    const cur = TYPING[tIdx]
    let t
    if (!del) {
      if (charIdx < cur.length) t = setTimeout(() => setCharIdx(c => c + 1), 75)
      else t = setTimeout(() => setDel(true), 1800)
    } else {
      if (charIdx > 0) t = setTimeout(() => setCharIdx(c => c - 1), 35)
      else { setDel(false); setTIdx(i => (i + 1) % TYPING.length) }
    }
    setTyped(cur.slice(0, charIdx))
    return () => clearTimeout(t)
  }, [charIdx, del, tIdx])

  /* ── Scroll reveal & active section ── */
  useEffect(() => {
    if (loading) return
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("vis")
          const s = e.target.dataset.sec
          if (s) setActive(s)
        }
      })
    }, { threshold: 0.12 })
    setTimeout(() => {
      document.querySelectorAll(".sr").forEach(el => io.observe(el))
      document.querySelectorAll("[data-sec]").forEach(el => io.observe(el))
    }, 100)
    return () => io.disconnect()
  }, [loading, filter])

  /* ── Skills visibility ── */
  useEffect(() => {
    if (!skillRef.current || loading) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsVis(true) }, { threshold: 0.25 })
    io.observe(skillRef.current)
    return () => io.disconnect()
  }, [loading])

  /* ── Close modal on Escape ── */
  useEffect(() => {
    const fn = e => { if (e.key === "Escape") setModal(null) }
    window.addEventListener("keydown", fn)
    return () => window.removeEventListener("keydown", fn)
  }, [])

  const submit = e => {
    e.preventDefault()

    // 1. Rate Limit Logic (1 minute)
    const lastSent = localStorage.getItem("portfolio_contact_last_sent")
    const now = Date.now()

    if (lastSent && now - parseInt(lastSent) < 60000) {
      const waitTime = Math.ceil((60000 - (now - parseInt(lastSent))) / 1000)
      setContactError(`Please wait ${waitTime} seconds before sending another message.`)
      setTimeout(() => setContactError(""), 5000)
      return
    }

    // 2. Clear any errors
    setContactError("")

    // 3. Construct Mailto Link
    const recipient = "elanthamizhan49@email.com"
    const subject = encodeURIComponent(`Message from ${form.name} via Portfolio`)
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n\n` +
      `Message:\n${form.msg}`
    )

    // 4. Update state and localStorage
    localStorage.setItem("portfolio_contact_last_sent", now.toString())
    setSent(true)

    // 5. Open Email Client
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`

    // 6. Reset Form (Optional - done when user clicks 'Send Another')
    // setForm({name:"",email:"",msg:""})
  }
  const filtered = PROJECTS.filter(p => filter === "All" || p.cat === filter)

  /* ─── LOADING SCREEN ─── */
  if (loading) return (
    <>
      <style>{STYLES}</style>
      <div style={{
        position:"fixed",inset:0,background:"#050508",zIndex:99999,
        display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:24
      }}>
        <div style={{position:"relative"}}>
          <div style={{
            width:80,height:80,border:"1px solid rgba(0,229,255,.2)",borderRadius:"50%",
            display:"flex",alignItems:"center",justifyContent:"center"
          }}>
            <div style={{
              width:60,height:60,border:"1px solid rgba(124,58,237,.4)",borderRadius:"50%",
              display:"flex",alignItems:"center",justifyContent:"center",animation:"rotSlow 3s linear infinite"
            }}>
              <span style={{
                fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.4rem",
                background:"linear-gradient(135deg,#00e5ff,#7c3aed)",
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"
              }}>EV</span>
            </div>
          </div>
        </div>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".7rem",color:"#64748b",letterSpacing:".15em"}}>
          LOADING PORTFOLIO... {Math.round(loadPct)}%
        </div>
        <div style={{width:200,height:2,background:"rgba(255,255,255,.08)",borderRadius:1,overflow:"hidden"}}>
          <div className="load-bar-fill" />
        </div>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:".62rem",color:"#7c3aed",letterSpacing:".1em"}}>
          elanthamizhan.dev
        </div>
      </div>
    </>
  )

  const C = dark ? "" : "lm"
  const S = (obj) => obj

  return (
    <div className={C} style={{background:"var(--bg)",color:"var(--tx)",fontFamily:"var(--fd)",minHeight:"100vh",position:"relative"}}>
      <style>{STYLES}</style>

      {/* Custom Cursor */}
      <div ref={dotRef} className="cur-dot" />
      <div ref={ringRef} className="cur-ring" />

      {/* ═══════════════ NAVBAR ═══════════════ */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:500,
        padding:"14px 48px",
        background:dark?"rgba(5,5,8,.75)":"rgba(240,242,255,.8)",
        backdropFilter:"blur(22px)",WebkitBackdropFilter:"blur(22px)",
        borderBottom:"1px solid var(--b)",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        transition:"all .3s"
      }}>
        <div style={{
          fontFamily:"var(--fm)",fontWeight:800,fontSize:"1.1rem",
          background:"linear-gradient(135deg,#00e5ff,#7c3aed)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
          letterSpacing:".04em"
        }}>EV</div>

        {/* Desktop links */}
        <div style={{display:"flex",gap:28,alignItems:"center"}}>
          {["Home","About","Skills","Projects","Experience","Contact"].map(s => (
            <a key={s} href={`#${s.toLowerCase()}`}
              className={`nl${active===s.toLowerCase()?" act":""}`}>
              {s}
            </a>
          ))}
        </div>

        <div style={{display:"flex",gap:10,alignItems:"center"}}>
          {/* Theme toggle */}
          <button onClick={() => setDark(d => !d)} style={{
            width:36,height:36,borderRadius:8,cursor:"pointer",
            background:"rgba(255,255,255,.06)",border:"1px solid var(--b2)",
            color:"var(--tx)",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center",
            transition:"all .3s"
          }}>
            {dark ? "☀️" : "🌙"}
          </button>
          <button className="btn-p" style={{padding:"8px 18px",display:"flex",alignItems:"center",gap:6}} onClick={downloadResume}>
            <Download size={14}/> Resume
          </button>
        </div>
      </nav>

      {/* ═══════════════ HERO ═══════════════ */}
      <section id="home" data-sec="home" style={{
        minHeight:"100vh",display:"flex",alignItems:"center",
        position:"relative",overflow:"hidden",paddingTop:80
      }}>
        {/* Three.js canvas */}
        <canvas ref={canvasRef} style={{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:0}} />

        {/* Grid overlay */}
        <div style={{
          position:"absolute",inset:0,zIndex:1,opacity:.035,
          backgroundImage:"linear-gradient(rgba(0,229,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.6) 1px,transparent 1px)",
          backgroundSize:"64px 64px",
        }} />
        <div className="scanline" style={{zIndex:2}} />

        {/* Hero content */}
        <div style={{position:"relative",zIndex:3,padding:"0 80px",maxWidth:960}}>
          {/* Badge */}
          <div className="au d1" style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
            <div style={{width:36,height:1,background:"var(--c1)"}} />
            <span className="sl">Welcome to my portfolio 👋</span>
          </div>

          {/* Name */}
          <h1 className="au d2" style={{
            fontSize:"clamp(2.6rem,6.5vw,5.2rem)",fontWeight:800,
            lineHeight:1.04,letterSpacing:"-.03em",marginBottom:14,whiteSpace:"nowrap"
          }}>
            I'm <span className="gtxt" style={{whiteSpace:"nowrap"}}>Elanthamizhan V.V</span>
          </h1>

          {/* Typing */}
          <div className="au d3" style={{
            fontSize:"clamp(.95rem,2vw,1.35rem)",marginBottom:28,
            fontFamily:"var(--fm)",color:"var(--mt)"
          }}>
            <span style={{color:"var(--c1)"}}>{">"} </span>
            {typed}
            <span style={{animation:"blink 1s infinite",color:"var(--c1)"}}>|</span>
          </div>

          {/* Bio */}
          <p className="au d4" style={{
            fontSize:"1rem",color:"var(--mt)",maxWidth:520,lineHeight:1.85,marginBottom:36
          }}>
            CS Engineering student passionate about crafting real-world applications,
            solving complex problems and building beautiful, performant web experiences.
          </p>

          {/* CTAs */}
          <div className="au d5" style={{display:"flex",gap:14,flexWrap:"wrap",marginBottom:48}}>
            <button className="btn-p" onClick={()=>document.getElementById("projects").scrollIntoView({behavior:"smooth"})}>
              View My Work →
            </button>
            <button className="btn-o" onClick={()=>document.getElementById("contact").scrollIntoView({behavior:"smooth"})}>
              Get In Touch
            </button>
          </div>

          {/* Socials */}
          <div className="au d5" style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            {[
              {i:<FaGithub size={16}/>,l:"GitHub",h:"https://github.com/Elanthamizhanvv"},
              {i:<FaLinkedin size={16}/>,l:"LinkedIn",h:"https://www.linkedin.com/in/elanthamizhan-v-v-3292282a4/"},
              {i:<Mail size={16}/>,l:"Email",h:"mailto:elanthamizhan49@email.com"},
            ].map(({i,l,h})=>(
              <a key={l} href={h} style={{
                display:"flex",alignItems:"center",gap:8,padding:"8px 16px",
                border:"1px solid var(--b2)",borderRadius:6,color:"var(--mt)",
                textDecoration:"none",fontFamily:"var(--fm)",fontSize:".78rem",
                transition:"all .3s"
              }}
              onMouseOver={e=>{e.currentTarget.style.color="var(--c1)";e.currentTarget.style.borderColor="var(--c1)";e.currentTarget.style.background="rgba(0,229,255,.06)"}}
              onMouseOut={e=>{e.currentTarget.style.color="var(--mt)";e.currentTarget.style.borderColor="var(--b2)";e.currentTarget.style.background="transparent"}}
              >{i}{l}</a>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{
          position:"absolute",bottom:36,left:"50%",transform:"translateX(-50%)",
          display:"flex",flexDirection:"column",alignItems:"center",gap:6,
          animation:"floatY 2.2s ease-in-out infinite",zIndex:3
        }}>
          <span style={{fontFamily:"var(--fm)",fontSize:".58rem",color:"var(--mt)",letterSpacing:".12em"}}>SCROLL</span>
          <ChevronDown size={18} color="var(--c1)" />
        </div>
      </section>

      {/* ═══════════════ ABOUT ═══════════════ */}
      <section id="about" data-sec="about" style={{padding:"120px 80px",maxWidth:1200,margin:"0 auto"}}>
        <SectionHeader tag="About Me" title={<>Crafting Digital <span className="gtxt">Experiences</span></>} />

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:72,alignItems:"start"}}>
          <div>
            {["A Computer Science Engineering student at Hindusthan Institute of Technology with a strong passion for web development, algorithms, and building products that matter.",
              "With hands-on internship experience at Cognifyz Technologies and a CGPA of 8.94, I bridge strong theoretical foundations with real-world engineering skills."].map((p,i)=>(
              <p key={i} className="sr" style={{fontSize:"1rem",color:"var(--mt)",lineHeight:1.9,marginBottom:20}}>{p}</p>
            ))}

            {/* Info row */}
            <div className="sr" style={{display:"flex",gap:16,marginBottom:36,flexWrap:"wrap",marginTop:8}}>
              {[
                {icon:<MapPin size={14}/>,t:"Thiruvannamalai, Tamil Nadu, India"},
                {icon:<GraduationCap size={14}/>,t:"B.E. CSE (Pursuing)"},
                {icon:<Award size={14}/>,t:"CGPA 8.94"},
              ].map(({icon,t})=>(
                <div key={t} style={{display:"flex",alignItems:"center",gap:6,fontFamily:"var(--fm)",fontSize:".75rem",color:"var(--mt)"}}>
                  <span style={{color:"var(--c1)"}}>{icon}</span>{t}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="sr" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {[{l:"CGPA",v:"8.94"},{l:"Projects",v:"2+"},{l:"Internship",v:"1"},{l:"Available",v:"Open"}].map(({l,v})=>(
                <div key={l} style={{
                  padding:"18px 20px",borderRadius:12,
                  background:"rgba(255,255,255,.03)",border:"1px solid var(--b)",
                  transition:"border-color .3s,background .3s"
                }}
                onMouseOver={e=>{e.currentTarget.style.borderColor="rgba(0,229,255,.25)";e.currentTarget.style.background="rgba(0,229,255,.04)"}}
                onMouseOut={e=>{e.currentTarget.style.borderColor="var(--b)";e.currentTarget.style.background="rgba(255,255,255,.03)"}}>
                  <div style={{fontSize:"1.9rem",fontWeight:800,color:"var(--c1)",letterSpacing:"-.02em"}}>{v}</div>
                  <div style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--mt)",letterSpacing:".1em",marginTop:3}}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="sr" style={{position:"relative",paddingLeft:16}}>
            <div className="tl-line" />
            {TIMELINE.map(({yr,title,sub,c,em},i)=>(
              <div key={i} style={{display:"flex",gap:20,marginBottom:28,paddingLeft:16}}>
                <div style={{
                  width:30,height:30,borderRadius:"50%",background:c,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:13,flexShrink:0,marginLeft:-31,zIndex:1,
                  boxShadow:`0 0 18px ${c}50`
                }}>{em}</div>
                <div style={{paddingTop:2}}>
                  <div style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--c1)",letterSpacing:".1em",marginBottom:3}}>{yr}</div>
                  <div style={{fontWeight:700,fontSize:".9rem",marginBottom:2}}>{title}</div>
                  <div style={{fontSize:".78rem",color:"var(--mt)"}}>{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ SKILLS ═══════════════ */}
      <section id="skills" data-sec="skills" ref={skillRef}
        style={{padding:"120px 80px",background:dark?"rgba(255,255,255,.012)":"rgba(0,0,0,.018)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <SectionHeader tag="Skills & Stack" title={<>My <span className="gtxt">Toolkit</span></>} />

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:20,marginBottom:48}}>
            {Object.entries(SKILLS).map(([cat,items],ci)=>(
              <div key={cat} className="sr glass" style={{padding:26,transition:"border-color .3s,transform .3s"}}
                onMouseOver={e=>{e.currentTarget.style.borderColor="rgba(0,229,255,.22)";e.currentTarget.style.transform="translateY(-4px)"}}
                onMouseOut={e=>{e.currentTarget.style.borderColor="var(--b)";e.currentTarget.style.transform="translateY(0)"}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:22}}>
                  <div style={{
                    width:34,height:34,borderRadius:8,
                    background:`linear-gradient(135deg,${["#00e5ff","#7c3aed","#f59e0b","#00e5ff"][ci]}18,${["#7c3aed","#00e5ff","#7c3aed","#f59e0b"][ci]}18)`,
                    border:`1px solid ${["#00e5ff","#7c3aed","#f59e0b","#00e5ff"][ci]}30`,
                    display:"flex",alignItems:"center",justifyContent:"center"
                  }}>
                    {[<Code2 size={15} color="#00e5ff"/>,<Globe size={15} color="#7c3aed"/>,<Database size={15} color="#f59e0b"/>,<Terminal size={15} color="#00e5ff"/>][ci]}
                  </div>
                  <span style={{fontWeight:700,fontSize:".88rem"}}>{cat}</span>
                </div>
                {items.map(({n,v})=>(
                  <div key={n} style={{marginBottom:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{fontFamily:"var(--fm)",fontSize:".78rem"}}>{n}</span>
                      <span style={{fontFamily:"var(--fm)",fontSize:".7rem",color:"var(--c1)"}}>{v}%</span>
                    </div>
                    <div className="sb">
                      <div className="sf" style={{width:skillsVis?`${v}%`:"0%"}} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Tech pill cloud */}
          <div className="sr" style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
            {["C","Java","Python","JavaScript","PHP","HTML5","CSS3","React","MySQL","Git","GitHub","VS Code","Node.js"].map(t=>(
              <span key={t} style={{
                padding:"7px 15px",borderRadius:6,
                background:"rgba(255,255,255,.04)",border:"1px solid var(--b2)",
                fontFamily:"var(--fm)",fontSize:".72rem",color:"var(--mt)",
                cursor:"default",transition:"all .25s"
              }}
              onMouseOver={e=>{e.currentTarget.style.color="var(--c1)";e.currentTarget.style.borderColor="var(--c1)";e.currentTarget.style.background="rgba(0,229,255,.05)"}}
              onMouseOut={e=>{e.currentTarget.style.color="var(--mt)";e.currentTarget.style.borderColor="var(--b2)";e.currentTarget.style.background="rgba(255,255,255,.04)"}}
              >{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ PROJECTS ═══════════════ */}
      <section id="projects" data-sec="projects" style={{padding:"120px 80px"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:24,marginBottom:52}}>
            <div>
              <div className="sr" style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                <div style={{width:36,height:1,background:"var(--c1)"}} />
                <span className="sl">Featured Work</span>
              </div>
              <h2 className="sr" style={{fontSize:"clamp(2rem,4vw,3rem)",fontWeight:800,letterSpacing:"-.02em"}}>
                My <span className="gtxt">Projects</span>
              </h2>
            </div>
            {/* Filters */}
            <div className="sr" style={{display:"flex",gap:8}}>
              {["All","Web","ML"].map(f=>(
                <button key={f} onClick={()=>setFilter(f)} style={{
                  padding:"8px 20px",borderRadius:6,cursor:"pointer",
                  fontFamily:"var(--fm)",fontSize:".72rem",letterSpacing:".04em",
                  background:filter===f?"linear-gradient(135deg,#00e5ff,#7c3aed)":"rgba(255,255,255,.04)",
                  color:filter===f?"#fff":"var(--mt)",
                  border:filter===f?"none":"1px solid var(--b2)",
                  transition:"all .3s"
                }}>{f}</button>
              ))}
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(340px,1fr))",gap:22}}>
            {filtered.length===0 ? (
              <div style={{gridColumn:"1/-1",textAlign:"center",padding:60,color:"var(--mt)",fontFamily:"var(--fm)"}}>
                No projects in this category yet. 🚀 Coming soon!
              </div>
            ) : filtered.map(p=>(
              <div key={p.id} className="sr pc glass" style={{overflow:"hidden"}} onClick={()=>setModal(p)}>
                {/* Card visual */}
                <div style={{
                  height:200,position:"relative",overflow:"hidden",
                  background:`linear-gradient(135deg,${p.color}12,${p.color==="00e5ff"?"#7c3aed":"#00e5ff"}10)`,
                  display:"flex",alignItems:"center",justifyContent:"center"
                }}>
                  <div style={{
                    position:"absolute",inset:0,
                    backgroundImage:"linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)",
                    backgroundSize:"28px 28px"
                  }} />
                  {/* Glow orb */}
                  <div style={{
                    position:"absolute",width:120,height:120,borderRadius:"50%",
                    background:p.color,opacity:.08,filter:"blur(30px)"
                  }} />
                  <div style={{fontSize:"3.8rem",position:"relative",animation:"floatY 3s ease-in-out infinite",
                    filter:`drop-shadow(0 0 18px ${p.color}70)`}}>{p.emoji}</div>
                  <div style={{
                    position:"absolute",top:14,right:14,padding:"3px 10px",borderRadius:4,
                    background:`${p.color}18`,border:`1px solid ${p.color}35`,
                    fontFamily:"var(--fm)",fontSize:".62rem",color:p.color,letterSpacing:".1em"
                  }}>{p.cat}</div>
                </div>
                {/* Card body */}
                <div style={{padding:26}}>
                  <h3 style={{fontSize:"1.05rem",fontWeight:700,marginBottom:10,letterSpacing:"-.01em"}}>{p.title}</h3>
                  <p style={{fontSize:".84rem",color:"var(--mt)",lineHeight:1.72,marginBottom:18}}>{p.desc}</p>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:18}}>
                    {p.tech.map(t=>(
                      <span key={t} className="tg" style={{background:"rgba(255,255,255,.05)",color:"var(--mt)"}}>{t}</span>
                    ))}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6,color:p.color,fontFamily:"var(--fm)",fontSize:".78rem"}}>
                    <ExternalLink size={13}/> View Details
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ EXPERIENCE ═══════════════ */}
      <section id="experience" data-sec="experience"
        style={{padding:"120px 80px",background:dark?"rgba(255,255,255,.012)":"rgba(0,0,0,.018)"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <SectionHeader tag="Experience & Education" title={<>My <span className="gtxt">Journey</span></>} />
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:52}}>

            {/* Work */}
            <div>
              <div className="sr" style={{display:"flex",alignItems:"center",gap:10,marginBottom:28}}>
                <Briefcase size={18} color="var(--c1)"/><span style={{fontWeight:700}}>Work Experience</span>
              </div>
              <div className="sr glass" style={{padding:28,position:"relative",overflow:"hidden",
                transition:"border-color .3s"}}
                onMouseOver={e=>e.currentTarget.style.borderColor="rgba(0,229,255,.22)"}
                onMouseOut={e=>e.currentTarget.style.borderColor="var(--b)"}>
                <div style={{
                  position:"absolute",top:0,left:0,width:3,height:"100%",
                  background:"linear-gradient(to bottom,#00e5ff,#7c3aed)"
                }} />
                <div style={{paddingLeft:14}}>
                  <div style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--c1)",letterSpacing:".1em",marginBottom:8}}>
                    2023 — PRESENT
                  </div>
                  <h4 style={{fontSize:"1rem",fontWeight:700,marginBottom:4}}>Full Stack Development Intern</h4>
                  <div style={{color:"var(--c2)",fontWeight:600,fontSize:".85rem",marginBottom:18}}>Cognifyz Technologies</div>
                  <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:8}}>
                    {["Developed frontend interfaces & backend REST APIs","Debugged critical production issues","Optimized web performance and load times","Collaborated with cross-functional dev teams"].map((x,i)=>(
                      <li key={i} style={{display:"flex",gap:10,fontSize:".83rem",color:"var(--mt)"}}>
                        <span style={{color:"var(--c1)",flexShrink:0,marginTop:1}}>▸</span>{x}
                      </li>
                    ))}
                  </ul>
                  <div style={{display:"flex",gap:7,marginTop:20,flexWrap:"wrap"}}>
                    {["React","Node.js","MySQL","CSS"].map(t=>(
                      <span key={t} className="tg" style={{background:"rgba(0,229,255,.07)",color:"var(--c1)",border:"1px solid rgba(0,229,255,.15)"}}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="sr" style={{display:"flex",alignItems:"center",gap:10,marginBottom:28}}>
                <GraduationCap size={18} color="var(--c2)"/><span style={{fontWeight:700}}>Education</span>
              </div>
              <div className="sr glass" style={{padding:28,position:"relative",overflow:"hidden",
                transition:"border-color .3s"}}
                onMouseOver={e=>e.currentTarget.style.borderColor="rgba(124,58,237,.3)"}
                onMouseOut={e=>e.currentTarget.style.borderColor="var(--b)"}>
                <div style={{
                  position:"absolute",top:0,left:0,width:3,height:"100%",
                  background:"linear-gradient(to bottom,#7c3aed,#f59e0b)"
                }} />
                <div style={{paddingLeft:14}}>
                  <div style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--c2)",letterSpacing:".1em",marginBottom:8}}>
                    2023 — 2027 (PURSUING)
                  </div>
                  <h4 style={{fontSize:"1rem",fontWeight:700,marginBottom:4}}>B.E. Computer Science Engineering</h4>
                  <div style={{color:"var(--c2)",fontWeight:600,fontSize:".85rem",marginBottom:4}}>Hindusthan Institute of Technology</div>
                  <div style={{fontSize:".78rem",color:"var(--mt)",display:"flex",alignItems:"center",gap:5,marginBottom:22}}>
                    <MapPin size={11}/>Coimbatore, Tamil Nadu
                  </div>
                  {/* CGPA badge */}
                  <div style={{
                    display:"inline-flex",alignItems:"center",gap:10,padding:"10px 20px",
                    borderRadius:8,background:"linear-gradient(135deg,rgba(0,229,255,.08),rgba(124,58,237,.08))",
                    border:"1px solid rgba(0,229,255,.18)"
                  }}>
                    <Star size={15} color="#f59e0b" fill="#f59e0b"/>
                    <span style={{fontWeight:800,fontSize:"1.1rem",color:"var(--c3)"}}>8.94</span>
                    <span style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--mt)"}}>CGPA</span>
                  </div>
                  <p style={{marginTop:20,fontSize:".8rem",color:"var(--mt)",lineHeight:1.7}}>
                    Relevant coursework: Data Structures, DBMS, Operating Systems, Computer Networks, OOP, Web Technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CONTACT ═══════════════ */}
      <section id="contact" data-sec="contact" style={{padding:"120px 80px"}}>
        <div style={{maxWidth:720,margin:"0 auto",textAlign:"center"}}>
          <div className="sr" style={{display:"flex",alignItems:"center",gap:12,marginBottom:14,justifyContent:"center"}}>
            <div style={{width:36,height:1,background:"var(--c1)"}} />
            <span className="sl">Get In Touch</span>
            <div style={{width:36,height:1,background:"var(--c1)"}} />
          </div>
          <h2 className="sr" style={{fontSize:"clamp(2rem,4vw,3rem)",fontWeight:800,marginBottom:14,letterSpacing:"-.02em"}}>
            Let's <span className="gtxt">Connect</span>
          </h2>
          <p className="sr" style={{color:"var(--mt)",marginBottom:48,lineHeight:1.85}}>
            Open to internships, collaborations and exciting projects. 
            My inbox is always open — let's build something great together!
          </p>

          {sent ? (
            <div className="sr glass" style={{padding:52,textAlign:"center"}}>
              <div style={{fontSize:"2.8rem",marginBottom:16}}>📬</div>
              <h3 style={{fontWeight:700,marginBottom:8}}>Opening Email Client...</h3>
              <p style={{color:"var(--mt)"}}>
                I've pre-filled the message for you. <br/>
                Please click <strong>Send</strong> in your email app to finish!
              </p>
              <button className="btn-o" style={{marginTop:24}} onClick={()=>{setSent(false); setForm({name:"",email:"",msg:""})}}>Send Another</button>
            </div>
          ):(
            <form className="sr" onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:16,textAlign:"left"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                <Field label="NAME" type="text" placeholder="John Doe" value={form.name}
                  onChange={v=>setForm(p=>({...p,name:v}))} required />
                <Field label="EMAIL" type="email" placeholder="john@example.com" value={form.email}
                  onChange={v=>setForm(p=>({...p,email:v}))} required />
              </div>
              <div>
                <label style={{fontFamily:"var(--fm)",fontSize:".66rem",color:"var(--mt)",letterSpacing:".1em",display:"block",marginBottom:7}}>
                  MESSAGE *
                </label>
                <textarea required rows={5} value={form.msg}
                  onChange={e=>setForm(p=>({...p,msg:e.target.value}))}
                  placeholder="Tell me about your project or opportunity..."
                  style={{
                    background:"var(--surf)",border:"1px solid var(--b2)",color:"var(--tx)",
                    padding:"12px 14px",borderRadius:8,fontFamily:"var(--fm)",fontSize:".83rem",
                    width:"100%",outline:"none",resize:"vertical",transition:"border-color .3s"
                  }}
                  onFocus={e=>e.target.style.borderColor="var(--c1)"}
                  onBlur={e=>e.target.style.borderColor="var(--b2)"}
                />
              </div>
              <button type="submit" className="btn-p" style={{alignSelf:"center",display:"flex",alignItems:"center",gap:7}}>
                <Send size={15}/> Send Message
              </button>
              {contactError && (
                <div style={{
                  color:"var(--c3)",
                  fontFamily:"var(--fm)",
                  fontSize:".75rem",
                  textAlign:"center",
                  padding:"10px",
                  background:"rgba(245,158,11,.1)",
                  border:"1px solid rgba(245,158,11,.2)",
                  borderRadius:6
                }}>
                  {contactError}
                </div>
              )}
            </form>
          )}

          {/* Social row */}
          <div className="sr" style={{display:"flex",gap:28,justifyContent:"center",marginTop:52}}>
            {[{i:<FaGithub size={20}/>,l:"GitHub",h:"https://github.com/Elanthamizhanvv"},{i:<FaLinkedin size={20}/>,l:"LinkedIn",h:"https://www.linkedin.com/in/elanthamizhan-v-v-3292282a4/"},{i:<Mail size={20}/>,l:"Email",h:"mailto:elanthamizhan49@gmail.com"}].map(({i,l,h})=>(
              <a key={l} href={h} style={{
                display:"flex",flexDirection:"column",alignItems:"center",gap:7,
                color:"var(--mt)",textDecoration:"none",transition:"color .3s"
              }}
              onMouseOver={e=>e.currentTarget.style.color="var(--c1)"}
              onMouseOut={e=>e.currentTarget.style.color="var(--mt)"}>
                {i}
                <span style={{fontFamily:"var(--fm)",fontSize:".65rem",letterSpacing:".1em"}}>{l}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer style={{
        borderTop:"1px solid var(--b)",padding:"22px 80px",
        display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,
        fontFamily:"var(--fm)",fontSize:".7rem",color:"var(--mt)"
      }}>
        <span>© 2025 <span style={{color:"var(--c1)"}}>Elanthamizhan V V</span> · Crafted with ❤️ in Tamil Nadu</span>
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{
          background:"rgba(255,255,255,.06)",border:"1px solid var(--b2)",
          borderRadius:6,padding:"6px 12px",cursor:"pointer",color:"var(--mt)",
          fontFamily:"var(--fm)",fontSize:".65rem",display:"flex",alignItems:"center",gap:6,
          transition:"all .3s"
        }}
        onMouseOver={e=>{e.currentTarget.style.color="var(--c1)";e.currentTarget.style.borderColor="var(--c1)"}}
        onMouseOut={e=>{e.currentTarget.style.color="var(--mt)";e.currentTarget.style.borderColor="var(--b2)"}}>
          ↑ Back to top
        </button>
      </footer>

      {/* ═══════════════ PROJECT MODAL ═══════════════ */}
      {modal && (
        <div className="mo" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
          <div className="mc">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
              <div>
                <div style={{fontSize:"2.8rem",marginBottom:8,filter:`drop-shadow(0 0 16px ${modal.color}70)`}}>{modal.emoji}</div>
                <h3 style={{fontSize:"1.25rem",fontWeight:700,marginBottom:8}}>{modal.title}</h3>
                <span className="tg" style={{background:`${modal.color}14`,color:modal.color,border:`1px solid ${modal.color}28`}}>
                  {modal.cat}
                </span>
              </div>
              <button onClick={()=>setModal(null)} style={{
                background:"rgba(255,255,255,.06)",border:"1px solid var(--b2)",
                borderRadius:8,padding:8,cursor:"pointer",color:"var(--tx)",transition:"all .3s",flexShrink:0
              }}
              onMouseOver={e=>{e.currentTarget.style.borderColor="var(--c1)";e.currentTarget.style.color="var(--c1)"}}
              onMouseOut={e=>{e.currentTarget.style.borderColor="var(--b2)";e.currentTarget.style.color="var(--tx)"}}
              ><X size={17}/></button>
            </div>

            <p style={{color:"var(--mt)",lineHeight:1.82,marginBottom:24,fontSize:".88rem"}}>{modal.long}</p>

            <div style={{marginBottom:24}}>
              <div style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--c1)",letterSpacing:".12em",marginBottom:12}}>
                KEY FEATURES
              </div>
              {modal.features.map((f,i)=>(
                <div key={i} style={{display:"flex",gap:10,fontSize:".84rem",color:"var(--mt)",marginBottom:8}}>
                  <span style={{color:modal.color,flexShrink:0}}>▸</span>{f}
                </div>
              ))}
            </div>

            <div>
              <div style={{fontFamily:"var(--fm)",fontSize:".65rem",color:"var(--c1)",letterSpacing:".12em",marginBottom:12}}>
                TECH STACK
              </div>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {modal.tech.map(t=>(
                  <span key={t} className="tg" style={{
                    background:`${modal.color}10`,color:modal.color,
                    border:`1px solid ${modal.color}22`,fontFamily:"var(--fm)"
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────── */
function SectionHeader({ tag, title }) {
  return (
    <div style={{marginBottom:56}}>
      <div className="sr" style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
        <div style={{width:36,height:1,background:"var(--c1)"}} />
        <span style={{fontFamily:"var(--fm)",fontSize:".72rem",color:"var(--c1)",letterSpacing:".16em",textTransform:"uppercase"}}>{tag}</span>
      </div>
      <h2 className="sr" style={{fontSize:"clamp(2rem,4vw,3rem)",fontWeight:800,letterSpacing:"-.02em"}}>{title}</h2>
    </div>
  )
}

function Field({ label, type, placeholder, value, onChange, required }) {
  return (
    <div>
      <label style={{fontFamily:"var(--fm)",fontSize:".66rem",color:"var(--mt)",letterSpacing:".1em",display:"block",marginBottom:7}}>
        {label} {required && "*"}
      </label>
      <input required={required} type={type} placeholder={placeholder} value={value}
        onChange={e=>onChange(e.target.value)}
        style={{
          background:"var(--surf)",border:"1px solid var(--b2)",color:"var(--tx)",
          padding:"12px 14px",borderRadius:8,fontFamily:"var(--fm)",fontSize:".83rem",
          width:"100%",outline:"none",transition:"border-color .3s,box-shadow .3s"
        }}
        onFocus={e=>{e.target.style.borderColor="var(--c1)";e.target.style.boxShadow="0 0 0 3px rgba(0,229,255,.08)"}}
        onBlur={e=>{e.target.style.borderColor="var(--b2)";e.target.style.boxShadow="none"}}
      />
    </div>
  )
}
