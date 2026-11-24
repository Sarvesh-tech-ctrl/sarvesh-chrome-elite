import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ArrowLeft, Menu, X, Instagram, Mail } from 'lucide-react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import ChromeScene from './ChromeScene'

const projects = [
  { id:'glucofree', n:'01', title:'GLUCOFREE', type:'Exploration / prototyping', desc:'Exploring optical approaches to non-invasive glucose monitoring through sensor experiments and early prototyping.', tags:['Optics','Sensors','Research'], status:'EXPLORATION', image:'/images/glucofree.webp' },
  { id:'phoenix', n:'02', title:'PHOENIX', type:'Concept', desc:'An AI-assisted financial research concept for company discovery, market context and simulated trading workflows.', tags:['AI','Finance','Product thinking'], status:'CONCEPT', image:'/images/phoenix.webp' },
  { id:'canteen', n:'03', title:'CANTEEN MANAGEMENT', type:'Development concept', desc:'A canteen operations system concept covering authentication, billing, inventory and reporting with Python, Flask and MySQL.', tags:['Python','Flask','MySQL'], status:'IN DEVELOPMENT', image:'/images/canteen.webp' },
  { id:'veyro', n:'04', title:'VEYRO', type:'Ongoing venture', desc:'An evolving e-commerce venture exploring product selection, brand building and digital commerce.', tags:['E-commerce','Brand','Entrepreneurship'], status:'ONGOING VENTURE', image:'/images/veyro.webp' },
  { id:'aurevia-global', n:'05', title:'AUREVIA GLOBAL', type:'Planned venture', desc:'An import-export business in preparation, exploring natural Indian products such as Kerala black pepper and premium Nilgiri tea, with an initial focus on building an India-based foundation.', tags:['Import / Export','Indian Products','Global Trade'], status:'IN PREPARATION', image:'/images/aurevia-global.webp' }
]
const nav = [{label:'Home',to:'/'},{label:'About',to:'/about'},{label:'Expertise',to:'/expertise'},{label:'Projects',to:'/projects'},{label:'Contact',to:'/contact'}]

function Intro({onEnter}) {
  useEffect(() => {
    const timer = window.setTimeout(onEnter, 6200)
    return () => window.clearTimeout(timer)
  }, [onEnter])
  return <motion.div className="intro intro-v4" initial={{opacity:1}} exit={{opacity:0,scale:1.025,filter:'blur(10px)'}} transition={{duration:.75,ease:[.7,0,.2,1]}}>
    <div className="intro-v4-grid" aria-hidden="true" />
    <div className="intro-v4-top"><span>SARVESH® / PERSONAL PORTFOLIO</span><span>INDIA · 2026</span></div>
    <div className="intro-v4-center">
      <motion.div className="intro-v4-kicker" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.25}}>INDEPENDENT CREATOR &amp; TECHNOLOGY ENTHUSIAST</motion.div>
      <div className="intro-v4-title-wrap"><motion.h1 className="intro-v4-title" initial={{opacity:0,y:48,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:1.15,delay:.65,ease:[.16,1,.3,1]}}>SARVESH<span>.</span></motion.h1><motion.div className="intro-v4-rule" initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1,delay:1.25,ease:[.7,0,.2,1]}} /></div>
      <motion.p className="intro-v4-tagline" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:1.65}}>IDEAS <i>×</i> TECHNOLOGY <i>×</i> CREATION</motion.p>
    </div>
    <div className="intro-v4-bottom"><span>CURIOUS BY NATURE. BUILT TO EXPLORE.</span><button onClick={onEnter}>ENTER PORTFOLIO <ArrowUpRight size={16}/></button></div>
    <div className="intro-v4-progress"><span /></div>
  </motion.div>
}

function Header({onMenu}) {
  return <header className="site-header">
    <Link to="/" className="brand">SARVESH<span>®</span></Link>
    <span className="header-center">INDEPENDENT CREATOR / INDIA</span>
    <button className="menu-trigger" onClick={onMenu}>MENU <Menu size={16}/></button>
  </header>
}
function MenuOverlay({open,onClose}) {
  return <AnimatePresence>{open && <motion.div className="menu-overlay" initial={{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:.65,ease:[.76,0,.24,1]}}>
    <div className="menu-head"><Link to="/" className="brand" onClick={onClose}>SARVESH<span>®</span></Link><button className="close-menu" onClick={onClose}>CLOSE <X size={17}/></button></div>
    <nav className="menu-links">{nav.map((item,i)=><motion.div key={item.to} initial={{opacity:0,x:-25}} animate={{opacity:1,x:0}} transition={{delay:.12+i*.07}}><Link to={item.to} onClick={onClose}><small>0{i+1}</small>{item.label}<ArrowUpRight/></Link></motion.div>)}</nav>
    <div className="menu-foot"><span>IDEAS. TECHNOLOGY. CREATION.</span><span>© SARVESH 2026</span></div>
  </motion.div>}</AnimatePresence>
}
function Footer() {
  return <footer className="footer"><div className="footer-top"><span>HAVE SOMETHING IN MIND?</span><Link to="/contact">LET'S CONNECT <ArrowUpRight size={17}/></Link></div><div className="footer-bottom"><span>© 2026 SARVESH</span><span>BUILT WITH INTENTION.</span><span>INDIA</span></div></footer>
}
function Home() {
  return <main>
    <section className="hero section-pad">
      <div className="eyebrow"><span className="eyebrow-dot"/> CREATIVE DIGITAL INNOVATOR <span className="eyebrow-line"/></div>
      <div className="hero-grid">
        <div className="hero-copy"><p className="overline">A PERSONAL DIGITAL SPACE</p><h1>BUILDING<br/><em>WHAT'S</em><br/>NEXT<span className="period">.</span></h1><p className="hero-desc">I explore ideas, experiment with technology and turn curiosity into things that can be built.</p><Link to="/projects" className="circle-link">EXPLORE WORK <ArrowUpRight size={17}/></Link></div>
        <div className="hero-art"><ChromeScene/><div className="art-caption"><span>FIG. 001 — FORM IN MOTION</span><span>INTERACTIVE STUDY</span></div><div className="art-index">01 / 04</div></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/><span className="hero-bottom-right">DESIGN × TECHNOLOGY × INITIATIVE</span></div>
    </section>
    <section className="manifesto section-pad"><div className="section-label">01 / A LITTLE ABOUT ME</div><div className="manifesto-content"><h2>CURIOUS BY NATURE.<br/><span>BUILT TO EXPLORE.</span></h2><div><p>I'm Sarvesh — a student and emerging creator interested in technology, product ideas and entrepreneurship. I like learning by building, testing and improving.</p><Link to="/about" className="text-link">MORE ABOUT ME <ArrowUpRight size={15}/></Link></div></div></section>
    <section className="featured section-pad"><div className="section-head"><div><div className="section-label">02 / SELECTED WORK</div><h2>THINGS IN<br/><span>PROGRESS.</span></h2></div><Link to="/projects" className="text-link">VIEW ALL PROJECTS <ArrowUpRight size={15}/></Link></div><div className="project-list">{projects.map(p=><Link className="project-row" to={`/projects/${p.id}`} key={p.id}><span className="project-number">{p.n}</span><span className="project-title">{p.title}</span><span className="project-type">{p.type}</span><ArrowUpRight className="project-arrow"/></Link>)}</div></section>
    <section className="statement section-pad"><p>THE NEXT IDEA<br/>STARTS WITH <span>CURIOSITY.</span></p><span className="statement-mark">S.</span></section>
    <Footer/>
  </main>
}
function PageIntro({number,kicker,title,children}) {return <section className="page-intro section-pad"><div className="section-label">{number} / {kicker}</div><h1>{title}</h1>{children}</section>}
function About(){return <main><PageIntro number="01" kicker="ABOUT" title={<>A WORK IN<br/><em>PROGRESS.</em></>}><p className="page-lead">I'm Sarvesh — a student, technology enthusiast and entrepreneur in progress. This space documents the ideas I explore, the things I build and the direction I'm growing toward.</p></PageIntro><section className="about-detail section-pad"><div className="section-label">THE APPROACH</div><div className="about-columns"><h2>LEARN.<br/>MAKE.<br/><span>REFINE.</span></h2><div><p>I believe useful things begin with curiosity and become stronger through experimentation. My interests move across software, emerging technology, product thinking and business.</p><p>This portfolio is a living record — not a claim to have everything figured out, but a place to show the process honestly.</p></div></div></section><Footer/></main>}
function Expertise(){const items=[['01','TECHNOLOGY','Python fundamentals, software concepts and hands-on experimentation.'],['02','PRODUCT THINKING','Turning early ideas into clearer problems, features and prototypes.'],['03','CREATIVE BUILDING','Visual identity, digital experiences and content-led brand exploration.'],['04','ENTREPRENEURSHIP','Learning through e-commerce experiments and venture development.']];return <main><PageIntro number="02" kicker="EXPERTISE" title={<>AREAS OF<br/><em>EXPLORATION.</em></>}><p className="page-lead">A growing toolkit shaped by learning, experimentation and projects.</p></PageIntro><section className="expertise-list section-pad">{items.map(([n,t,d])=><div className="expertise-row" key={n}><span>{n}</span><h2>{t}</h2><p>{d}</p><ArrowUpRight/></div>)}</section><Footer/></main>}
function Projects(){return <main><PageIntro number="03" kicker="PROJECTS" title={<>SELECTED<br/><em>EXPLORATIONS.</em></>}><p className="page-lead">A collection of concepts, experiments and ventures at different stages. Each project is labelled honestly.</p></PageIntro><section className="projects-grid section-pad">{projects.map(p=><Link to={`/projects/${p.id}`} className="project-card" key={p.id}><div className="project-card-top"><span>{p.n} / 05</span><span>{p.status}</span></div><div className={`project-visual visual-${p.id}`}><img src={p.image} alt={`${p.title} project visual`} loading="lazy"/><span>{p.title}</span><i/></div><div className="project-card-info"><h2>{p.title}</h2><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="card-bottom">EXPLORE PROJECT <ArrowUpRight size={16}/></div></Link>)}</section><Footer/></main>}
function ProjectDetail(){const {pathname}=useLocation();const id=pathname.split('/').pop();const p=projects.find(x=>x.id===id);if(!p)return <Projects/>;return <main><section className="detail-page section-pad"><Link to="/projects" className="back-link"><ArrowLeft size={15}/> ALL PROJECTS</Link><div className="section-label">{p.n} / {p.status}</div><h1>{p.title}</h1><p className="page-lead">{p.desc}</p><div className={`detail-visual visual-${p.id}`}><img src={p.image} alt={`${p.title} project visual`} loading="lazy"/><span>{p.title}</span><i/></div><div className="detail-meta"><div><small>STAGE</small><strong>{p.type}</strong></div><div><small>FOCUS</small><strong>{p.tags.join(' / ')}</strong></div><div><small>NOTE</small><strong>Work in progress. Details will evolve as the project develops.</strong></div></div></section><Footer/></main>}
function Contact(){return <main><PageIntro number="04" kicker="CONTACT" title={<>LET'S MAKE<br/><em>CONNECTIONS.</em></>}><p className="page-lead">Have an idea, a question or an interesting opportunity? Reach out.</p></PageIntro><section className="contact-links section-pad"><a href="mailto:sarveshv2301@gmail.com"><span><Mail/> EMAIL</span><strong>sarveshv2301@gmail.com</strong><ArrowUpRight/></a><a href="https://instagram.com/sarveshhhh.irl" target="_blank" rel="noreferrer"><span><Instagram/> INSTAGRAM</span><strong>@sarveshhhh.irl</strong><ArrowUpRight/></a></section><Footer/></main>}
function Shell(){const [menu,setMenu]=useState(false);const [intro,setIntro]=useState(!sessionStorage.getItem('sarveshIntroSeen'));const location=useLocation();useEffect(()=>{window.scrollTo(0,0);setMenu(false)},[location.pathname]);const enter=()=>{sessionStorage.setItem('sarveshIntroSeen','1');setIntro(false)};return <><AnimatePresence>{intro&&<Intro onEnter={enter}/>}</AnimatePresence><Header onMenu={()=>setMenu(true)}/><MenuOverlay open={menu} onClose={()=>setMenu(false)}/><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.35}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/expertise" element={<Expertise/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<ProjectDetail/>}/><Route path="/contact" element={<Contact/>}/></Routes></motion.div></AnimatePresence></>}
export default function App(){return <Shell/>}