"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, MessageCircle, Moon, Play, Sun } from "lucide-react"

type Project = {
  id: string
  number: string
  title: string
  type: "web" | "audiovisual"
  category: string
  summary: string
  year: string
  color: string
  image?: string
  stack: string[]
  details?: string
  format?: string
  url: string
}

const projects: Project[] = [
  { id: "realityshopve", number: "01", title: "Reality Shop VE", type: "web", category: "Web & Apps", summary: "Plataforma inmobiliaria para la compra y venta de propiedades en Venezuela.", year: "2025", color: "#d9e8dc", stack: ["Next.js", "TypeScript", "Tailwind"], url: "https://realityshopve.vercel.app", image: "/realityshopve.png" },
  { id: "dientes-sanos", number: "02", title: "Dientes Sanos", type: "web", category: "Web & Apps", summary: "Sitio web para clínica dental con información de servicios y contacto.", year: "2025", color: "#e8f0e8", stack: ["React", "Tailwind"], url: "https://dientes-sanos.vercel.app", image: "/dientes-sanos.png" },
  { id: "matchve", number: "03", title: "Match VE", type: "web", category: "Web & Apps", summary: "Plataforma de conexión y matching para profesionales y emprendedores.", year: "2025", color: "#f0e8e8", stack: ["Next.js", "Supabase", "Tailwind"], url: "https://matchve.vercel.app", image: "/matchve.png" },
  { id: "bautizo-ethan-rose", number: "04", title: "Bautizo Ethan & Rose", type: "audiovisual", category: "Audiovisual & Motion", summary: "Sitio conmemorativo y recuerdo digital del bautizo de Ethan y Rose.", year: "2025", color: "#e8e8f0", stack: ["HTML", "CSS", "JavaScript"], url: "https://bautizo-ethan-rose.vercel.app", image: "/bautizo.png" },
  { id: "amplikaa", number: "05", title: "Amplikaa", type: "web", category: "Web & Apps", summary: "Plataforma digital para amplificar proyectos creativos y marcas personales.", year: "2025", color: "#f0e8d8", stack: ["Next.js", "TypeScript", "Tailwind"], url: "https://amplikaa.vercel.app", image: "/amplikaa.png" },
  { id: "dcofre", number: "06", title: "D Cofre", type: "web", category: "Web & Apps", summary: "Sitio web institucional para D Cofre con información de servicios y portafolio.", year: "2025", color: "#e8e0e0", stack: ["React", "Tailwind"], url: "https://dcofre.vercel.app", image: "/dcofre.png" },
]

const videos = [
  { id: "clinica-dental", title: "Clínica Dental", category: "Odontología", src: "/videos/clinica-dental.mp4" },
  { id: "panda-1", title: "Panda Barber Estudio 01", category: "Barbería", src: "/videos/panda-1.mp4" },
  { id: "panda-2", title: "Panda Barber Estudio 02", category: "Barbería", src: "/videos/panda-2.mp4" },
  { id: "panda-3", title: "Panda Barber Estudio 03", category: "Barbería", src: "/videos/panda-3.mp4" },
  { id: "panda-4", title: "Panda Barber Estudio 04", category: "Barbería", src: "/videos/panda-4.mp4" },
  { id: "panda-5", title: "Panda Barber Estudio 05", category: "Barbería", src: "/videos/panda-5.mp4" },
  { id: "panda-6", title: "Panda Barber Estudio 06", category: "Barbería", src: "/videos/panda-6.mp4" },
  { id: "panda-7", title: "Panda Barber Estudio 07", category: "Barbería", src: "/videos/panda-7.mp4" },
  { id: "panda-8", title: "Panda Barber Estudio 08", category: "Barbería", src: "/videos/panda-8.mp4" },
  { id: "panda-9", title: "Panda Barber Estudio 09", category: "Barbería", src: "/videos/panda-9.mp4" },
  { id: "panda-10", title: "Panda Barber Estudio 10", category: "Barbería", src: "/videos/panda-10.mp4" },
  { id: "panda-11", title: "Panda Barber Estudio 11", category: "Barbería", src: "/videos/panda-11.mp4" },
  { id: "panda-12", title: "Panda Barber Estudio 12", category: "Barbería", src: "/videos/panda-12.mp4" },
  { id: "panda-13", title: "Panda Barber Estudio 13", category: "Barbería", src: "/videos/panda-13.mp4" },
  { id: "panda-14", title: "Panda Barber Estudio 14", category: "Barbería", src: "/videos/panda-14.mp4" },
  { id: "panda-15", title: "Panda Barber Estudio 15", category: "Barbería", src: "/videos/panda-15.mp4" },
]

const WHATSAPP_PHONE = "58412463371"
const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`

const filters = ["Todo", "Web & Apps", "Audiovisual & Motion"] as const
const navItems = [{ id: "inicio", label: "Inicio" }, { id: "proyectos", label: "Proyectos" }, { id: "enfoque", label: "Enfoque" }, { id: "contacto", label: "Contacto" }]

function BrandMark() {
  return <a href="#inicio" className="brand-mark" aria-label="Víctor Díaz, inicio"><Image src="/victor-diaz.jpg" alt="" width={36} height={36} className="brand-photo" /><span className="brand-name">VÍCTOR DÍAZ<br /><small>DESARROLLADOR · PRODUCTOR AUDIOVISUAL</small></span></a>
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isVideo = project.type === "audiovisual"
  const shouldReduce = useReducedMotion()
  const hoverConfig = shouldReduce ? {} : { y: -6, scale: 1.01 }
  return (
    <motion.a href={project.url} target="_blank" rel="noopener noreferrer" className={`project-card ${isVideo ? "project-video" : "project-web"}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.28, delay: index * 0.045 }} whileHover={hoverConfig} whileTap={{ scale: 0.97 }} aria-label={`Visitar ${project.title}`}>
      <div className="project-art" style={{ backgroundColor: project.color }}>
        {project.image && <Image src={project.image} alt={`Vista previa de ${project.title}`} fill sizes="(max-width: 700px) 100vw, 50vw" className="art-image" />}
        {isVideo ? <><div className="film-overlay" /><span className="format-tag">{project.format}</span><span className="play-badge"><Play size={16} fill="currentColor" /></span><span className="art-caption">STILL / {project.number}</span></> : <><span className="web-kicker">DIGITAL PRODUCT — {project.year}</span><span className="art-caption">{project.stack[0]} / INTERFACE</span><span className="corner-index">{project.number}</span></>}
      </div>
      <div className="project-info"><div><span className="eyebrow project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div><span className="project-arrow"><ArrowUpRight size={19} /></span></div>
    </motion.a>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todo")
  const [dark, setDark] = useState(true)
  const [activeSection, setActiveSection] = useState("inicio")
  const [intro, setIntro] = useState(true)
  const [introComplete, setIntroComplete] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1])
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, shouldReduceMotion ? 0 : 80])

  const visibleProjects = projects.filter((project) => filter === "Todo" || project.category === filter)
  // Slides de video para el hero - usan los videos del portafolio
  const [heroVideoIndex, setHeroVideoIndex] = useState(0)
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false)
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const [heroAutoPlay, setHeroAutoPlay] = useState(true)

  // Efecto: autoplay timer de 2 segundos
  useEffect(() => {
    if (!heroAutoPlay) return
    const timer = setInterval(() => {
      setHeroVideoIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1))
    }, 2000)
    return () => clearInterval(timer)
  }, [heroAutoPlay])

  // Cuando el video del hero termina de reproducirse, avanzar automatico
  useEffect(() => {
    if (!heroVideoPlaying || !heroVideoRef.current) return
    heroVideoRef.current.onended = () => {
      setHeroVideoIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1))
    }
    return () => {
      if (heroVideoRef.current) {
        heroVideoRef.current.onended = null
      }
    }
  }, [heroVideoPlaying])

  // Slides de video para el hero - mapeamos los videos disponibles
  const videoSlides = videos.map((video, i) => ({
    id: video.id,
    title: video.title,
    category: video.category,
    src: video.src,
    key: video.id,
  }))

  const filterCounts = { "Todo": "06", "Web & Apps": "05", "Audiovisual & Motion": "01" }
  const [heroSlide, setHeroSlide] = useState(0)
  const videoRefs = useRef<Record<string, HTMLVideoElement>>({})
  const [pausedIds, setPausedIds] = useState(new Set(videos.map((v) => v.id)))
  const [mutedIds, setMutedIds] = useState(new Set(videos.map((v) => v.id)))

  const toggleVideo = (id: string) => {
    const el = videoRefs.current[id]
    if (!el) return
    const willPlay = el.paused
    videos.forEach((v) => {
      const other = videoRefs.current[v.id]
      if (other) {
        other.pause()
        other.muted = true
      }
    })
    if (willPlay) {
      el.muted = false
      el.play()
      setPausedIds(new Set(videos.filter((v) => v.id !== id).map((v) => v.id)))
      setMutedIds(new Set(videos.filter((v) => v.id !== id).map((v) => v.id)))
    } else {
      el.muted = true
      setPausedIds(new Set(videos.map((v) => v.id)))
      setMutedIds(new Set(videos.map((v) => v.id)))
    }
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIntro(false)
      setIntroComplete(true)
    }, shouldReduceMotion ? 0 : 1100)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id) })
    }, { rootMargin: "-35% 0px -55% 0px" })
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section))
    return () => { window.clearTimeout(timeout); observer.disconnect() }
  }, [shouldReduceMotion])

  return <div className={`portfolio ${dark ? "theme-dark" : "theme-light"}`}>
    <motion.div className="reading-progress" style={{ scaleX: progressScale }} />
    <AnimatePresence>{intro && <motion.div className="intro-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}><div className="intro-content"><span className="intro-mark">v<span>.</span></span><motion.div className="intro-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, ease: "easeInOut", delay: 0.1 }} /><span className="intro-label" style={{ opacity: introComplete ? 1 : 0, transition: "opacity 0.4s ease 0.6s" }}>VÍCTOR DÍAZ</span></div><button className="intro-skip" onClick={() => { setIntro(false); setIntroComplete(true) }}>ENTRAR <ArrowRight size={14} /></button></motion.div>}</AnimatePresence>
    <header className="site-header"><BrandMark /><nav className="desktop-nav" aria-label="Navegación principal">{navItems.map((item) => <a key={item.id} href={`#${item.id}`} className={activeSection === item.id ? "nav-active" : ""}>{item.label}{activeSection === item.id && <motion.span layoutId="nav-indicator" className="nav-indicator" />}</a>)}</nav><div className="header-actions"><span className="availability"><i /> DISPONIBLE PARA PROYECTOS</span><button className="theme-toggle" aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"} onClick={() => setDark(!dark)}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button><a href="#contacto" className="header-contact">HABLEMOS <ArrowUpRight size={14} /></a></div></header>
    <main>
      <section className="hero section-wrap" id="inicio"><div className="hero-copy"><motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.45 }} className="hero-intro"><span className="eyebrow">DISEÑO + CÓDIGO + NARRATIVA</span><span className="hero-location">ARAGUA, VENEZUELA / TRABAJO GLOBAL</span></motion.div><motion.h1 style={{ y: heroY }} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38, duration: 0.55 }}>Hago que las<br /><span className="headline-outline">ideas</span> se <span className="headline-accent">sientan.</span></motion.h1><motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.62 }}><p>Desarrollo web full-stack y producción audiovisual. Creo experiencias digitales con <strong>estructura, carácter y una historia que contar.</strong></p><div className="hero-ctas"><a className="button-primary" href="#proyectos">VER PROYECTOS <ArrowDownRight size={16} /></a><a className="button-text" href="#contacto">CUÉNTAME TU IDEA <ArrowUpRight size={15} /></a></div></motion.div></div><motion.div className="hero-visual-slider" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.38, duration: 0.6 }}>
  <div className="slider-track" style={{ transform: `translateX(-${heroVideoIndex * 100}%)` }}>
    {videoSlides.map((video, i) => {
      const isActive = i === heroVideoIndex
      return (
        <div
          key={video.id}
          className={`slider-slide ${isActive ? "active" : ""}`}
          style={{ width: "100%", height: "100%" }}
        >
          <video
            ref={(el) => { if (el && isActive) heroVideoRef.current = el }}
            src={video.src}
            className="video-thumb"
            playsInline
            muted={!isActive}
            autoPlay={isActive}
            loop
            onPlay={() => { if (isActive) { setHeroVideoPlaying(true); toggleVideo(video.id) } }}
            onPause={() => { if (isActive) setHeroVideoPlaying(false) }}
          />
          {heroVideoPlaying && heroVideoRef.current && heroVideoRef.current.paused && (
            <div className="video-play-overlay" aria-label={`Reproducir ${video.title}`}>
              <Play size={24} fill="currentColor" />
            </div>
          )}
        </div>
      )
    })}
  </div>
  <div className="slider-dots">
    {videoSlides.map((_, i) => (
      <button key={i} className={`slider-dot ${i === heroVideoIndex ? "active" : ""}`} onClick={() => setHeroVideoIndex(i) } />
    ))}
  </div>
  <button className="slider-arrow slider-prev" onClick={() => setHeroVideoIndex((prev) => (prev === 0 ? videoSlides.length - 1 : prev - 1))}>‹</button>
  <button className="slider-arrow slider-next" onClick={() => setHeroVideoIndex((next) => (next === videoSlides.length - 1 ? 0 : next + 1))}>›</button>
</motion.div><div className="hero-footnote"><span>SCROLL PARA EXPLORAR <ArrowDown size={13} /></span><span>INDEPENDIENTE · VENEZUELA</span></div></section>
      <section className="projects-section section-wrap" id="proyectos"><div className="section-heading"><div><span className="eyebrow section-label">01 — SELECCIÓN 2024 / 25</span><h2>Trabajo <em>reciente.</em></h2></div><p>Dos disciplinas, una misma obsesión: hacer que cada detalle importe.</p></div><div className="filter-row" role="tablist" aria-label="Filtrar proyectos">{filters.map((item) => <motion.button role="tab" aria-selected={filter === item} key={item} className={`filter-pill ${filter === item ? "selected" : ""}`} onClick={() => setFilter(item)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} transition={{ duration: 0.2 }}>{filter === item && <motion.span layoutId="filter-indicator" className="filter-indicator" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}<span>{item}</span><span className="filter-count">{filterCounts[item]}</span></motion.button>)}</div><motion.div layout className="project-grid"><AnimatePresence mode="popLayout">{visibleProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.id} />)}</AnimatePresence></motion.div><div className="projects-foot"><span>01—06 / PROYECTOS SELECCIONADOS</span><span>ACTUALIZADO · MAYO 2025</span></div></section>
      <section className="videos-section section-wrap" id="videos"><div className="section-heading"><div><span className="eyebrow section-label">04 — CONTENIDO AUDIOVISUAL</span><h2>Trabajo en <em>movimiento.</em></h2></div><p>Piezas de barbería y odontología producidas para redes sociales y clientes.</p></div><div className="video-grid">
  {videos.map((video) => (
    <div className="video-card" key={video.id} onClick={() => toggleVideo(video.id)}>
      <video
        ref={(el) => { if (el) videoRefs.current[video.id] = el }}
        src={video.src}
        className="video-thumb"
        playsInline
        muted
        preload="auto"
        onPlay={() => {
          // El video empieza a reproducirse y quitamos el mute
          if (videoRefs.current[video.id]) {
            videoRefs.current[video.id].muted = false
          }
          setPausedIds((prev) => { const next = new Set(prev); next.delete(video.id); return next })
        }}
        onPause={() => {
          // Al poner en pausa, volvemos a mutear
          if (videoRefs.current[video.id]) {
            videoRefs.current[video.id].muted = true
          }
          setPausedIds((prev) => { const next = new Set(prev); next.add(video.id); return next })
        }}
      />
      {pausedIds.has(video.id) && (
        <div className="video-play-overlay" aria-label={`Reproducir ${video.title}`}>
          <Play size={30} fill="currentColor" />
        </div>
      )}
      <div className="video-info"><span className="video-category">{video.category}</span><h3>{video.title}</h3></div>
    </div>
  ))}
</div></section>
      <section className="approach-section section-wrap" id="enfoque"><div className="approach-top"><span className="eyebrow section-label">02 — CÓMO LO VEO</span><span className="approach-symbol">( ∴ )</span></div><div className="approach-content"><h2>El código da<br />forma. La imagen<br /><em>deja huella.</em></h2><div className="approach-aside"><p>Me muevo entre el detalle técnico y la intuición visual. No son dos mundos: son dos maneras de resolver la misma pregunta.</p><div className="approach-rule" /><div className="approach-principles"><div><span>01</span><p>Menos ruido.<br /><strong>Más intención.</strong></p></div><div><span>02</span><p>Lo funcional<br /><strong>también emociona.</strong></p></div></div><a href="#contacto" className="text-link">MI FORMA DE TRABAJAR <ArrowUpRight size={16} /></a></div></div><div className="approach-stamp"><span>BUEN TRABAJO</span><strong>SE NOTA</strong><span>EN LO QUE NO SE VE</span></div></section>
      <section className="contact-section section-wrap" id="contacto"><div className="contact-heading"><span className="eyebrow section-label">03 — EL SIGUIENTE PASO</span><h2>¿Qué tienes<br />en <em>mente?</em></h2><p>Cuéntame en qué estás trabajando. Lo demás lo vemos juntos.</p></div><div className="contact-action"><span className="eyebrow">CONTACTO DIRECTO · WHATSAPP</span><p>Una idea, una colaboración o simplemente una pregunta. Estoy a un mensaje de distancia.</p><a className="button-primary whatsapp-button" href={whatsappLink("Hola Víctor, vi tu portafolio y me gustaría hablar contigo sobre un proyecto.")} target="_blank" rel="noopener noreferrer">ESCRÍBEME POR WHATSAPP <MessageCircle size={17} /></a><span className="whatsapp-number">+58 412 463 371</span></div></section>
    </main><footer className="site-footer section-wrap"><BrandMark /><span>© 2026 VÍCTOR DÍAZ — HECHO CON INTENCIÓN.</span><a href="#inicio">VOLVER ARRIBA <ArrowUpRight size={13} /></a></footer>
    <nav className="mobile-nav" aria-label="Navegación móvil">{navItems.map((item) => <a href={`#${item.id}`} key={item.id} className={activeSection === item.id ? "mobile-active" : ""}>{activeSection === item.id && <motion.span layoutId="mobile-nav-indicator" className="mobile-nav-indicator" />}<ArrowUpRight size={17} /><span>{item.label}</span></a>)}</nav>
  </div>
}
