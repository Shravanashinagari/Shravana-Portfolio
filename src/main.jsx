import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, ChevronRight, Code2, FileText, Github, GraduationCap, Linkedin, Menu, Moon, Pause, Play, Search, Sparkles, Sun, Trophy, X } from 'lucide-react';
import './style.css';
import './studio.css';
import { CountUp, CursorAccent, MagneticLink, ProjectPreview } from './StudioParts';

const sections = [['About','about'],['Skills','skills'],['Projects','projects'],['Experience','experience'],['Certifications','certifications'],['Contact','contact']];
const reveal = { initial: { opacity: 0, y: 42 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } };

function OpeningSequence({ onFinish }) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 2700);
    return () => window.clearTimeout(timer);
  }, [onFinish]);
  return <motion.div className="opening" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .3, delay: .3 } }} aria-label="Portfolio introduction">
    <motion.div className="openingCurtain curtainLeft" exit={{ x: '-102%', transition: { duration: .65, ease: [0.76, 0, 0.24, 1] } }}/>
    <motion.div className="openingCurtain curtainRight" exit={{ x: '102%', transition: { duration: .65, ease: [0.76, 0, 0.24, 1] } }}/>
    <motion.div className="openingCenter" exit={{ opacity: 0, scale: 1.12, transition: { duration: .3 } }}>
      <div className="openingRings"><i/><i/><i/></div>
      <motion.div className="openingMark" initial={{ opacity: 0, scale: .7, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}>SS<span>.</span></motion.div>
      <motion.div className="openingName" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55, duration: .6 }}>SHRAVANA SHINAGARI</motion.div>
      <div className="openingLine"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2.3, ease: 'easeInOut' }}/></div>
    </motion.div>
    <button className="skipIntro" onClick={onFinish}>Skip intro <ArrowRight size={15}/></button>
  </motion.div>;
}

function ProjectShowcase({ projects, onSelect }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const ref = useRef(null);
  const visible = useInView(ref, { amount: .35 });
  const reduced = useReducedMotion();
  const current = Math.min(index, Math.max(0, projects.length - 1));
  function move(step) {
    setDirection(step);
    setIndex(i => (i + step + projects.length) % projects.length);
  }
  useEffect(() => {
    if (!visible || !playing || interacting || reduced || projects.length < 2) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex(i => (i + 1) % projects.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [visible, playing, interacting, reduced, projects.length]);
  if (!projects.length) return null;
  const v = projects[current];
  return <div ref={ref} className="showcase" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
    onFocus={() => setInteracting(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}
    aria-label="Project showcase" aria-roledescription="carousel">
    <div className="slideWindow">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.article key={v.slug} className="showcaseSlide panel" custom={direction}
          initial={reduced ? false : { opacity: 0, x: direction * 65 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduced ? 0 : direction * -65 }}
          transition={{ duration: reduced ? 0 : .38, ease: [0.22, 1, 0.36, 1] }}>
          <ProjectPreview art={v.art} title={v.title}/>
          <div className="showcaseBody">
            <div className="eyebrow">{v.category}</div><h3>{v.title}</h3><p>{v.description}</p>
            <div className="chips flex flex-wrap">{v.stack.map(s => <span key={s}>{s}</span>)}</div>
            <div className="slideLinks"><button className="textButton" onClick={() => onSelect(v)}>Project details <ArrowRight size={16}/></button>
              {v.url && <a className="textButton" href={v.url} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>}</div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
    <div className="slideControls">
      <div className="slideDots">{projects.map((p, i) => <button key={p.slug} aria-label={'Show ' + p.title} aria-current={i === current ? 'true' : undefined}
        onClick={() => { setDirection(i >= current ? 1 : -1); setIndex(i); }} className={i === current ? 'current' : ''}/>)}</div>
      <div className="slideArrows">
        {!reduced && projects.length > 1 && <button className="iconButton" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>}
        <button className="iconButton" aria-label="Previous project" disabled={projects.length < 2} onClick={() => move(-1)}><ArrowLeft size={18}/></button>
        <button className="iconButton" aria-label="Next project" disabled={projects.length < 2} onClick={() => move(1)}><ArrowRight size={18}/></button>
      </div>
    </div>
    <div className="projectIndexGrid">
      {projects.map((p, i) => <motion.button key={p.slug} className={'projectIndexCard ' + (i === current ? 'isCurrent' : '')}
        initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: .45, delay: i * .07 }} onClick={() => { setDirection(i >= current ? 1 : -1); setIndex(i); }}
        aria-label={'Feature ' + p.title} aria-pressed={i === current}>
        <ProjectPreview art={p.art} title={p.title} compact/>
        <span className="indexCardText"><small>{p.category}</small><strong>{p.title}</strong><ArrowUpRight size={16}/></span>
      </motion.button>)}
    </div>
  </div>;
}

function StudioHeader({ profile, menu, setMenu, dark, setDark, setPalette, setQuery }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const media = window.matchMedia('(min-width: 1001px)');
    const resize = () => { if (media.matches) setMenu(false); };
    media.addEventListener('change', resize);
    return () => { window.removeEventListener('scroll', update); media.removeEventListener('change', resize); };
  }, [setMenu]);
  return <header className={'header studioHeader ' + (scrolled ? 'isScrolled' : '')}>
    <div className="nav wrap flex items-center justify-between">
      <a className="brand" href="#home" onClick={() => setMenu(false)}><span className="monogram">SS</span><span>{profile.shortName}<i>.</i></span></a>
      <nav className="navlinks desktopNav" aria-label="Main navigation">
        {sections.map(([label,id]) => <a key={id} href={'#'+id}>{label}</a>)}
      </nav>
      <div className="navtools flex items-center">
        <button className="iconButton" aria-label="Search sections" onClick={() => {setPalette(true);setQuery('');}}><Search size={18}/></button>
        <button className="iconButton" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="iconButton menuButton" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="mobile-navigation"
          onClick={() => setMenu(!menu)}>{menu ? <X size={18}/> : <Menu size={18}/>}</button>
      </div>
    </div>
    <AnimatePresence>{menu && <motion.nav id="mobile-navigation" className="mobileNav" aria-label="Mobile navigation"
      initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: .22 }}>
      {sections.map(([label,id], i) => <motion.a key={id} href={'#'+id} onClick={() => setMenu(false)}
        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .025 }}>
        <small>0{i+1}</small>{label}<ArrowUpRight size={15}/>
      </motion.a>)}
    </motion.nav>}</AnimatePresence>
  </header>;
}

function App() {
  const [data,setData] = useState(null);
  const [intro,setIntro] = useState(true);
  const [ambient,setAmbient] = useState(true);
  const reduced = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const portraitY = useTransform(heroScroll, [0, 1], [0, 55]);
  const finishIntro = useCallback(() => setIntro(false), []);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const [error,setError] = useState('');
  const [dark,setDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark');
  const [menu,setMenu] = useState(false);
  const [palette,setPalette] = useState(false);
  const [query,setQuery] = useState('');
  const [filter,setFilter] = useState('All');
  const [selected,setSelected] = useState(null);
  const [status,setStatus] = useState('');
  const [statusType,setStatusType] = useState('');
  const [sending,setSending] = useState(false);
  useEffect(() => {
    fetch('/api/portfolio').then(r => { if (!r.ok) throw Error(); return r.json(); }).then(setData)
      .catch(() => setError('Unable to load the portfolio. Please refresh the page.'));
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme',dark ? 'dark' : 'light');
  }, [dark]);
  useEffect(() => {
    const key = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(v => !v); setQuery(''); }
      if (e.key === 'Escape') { setPalette(false); setSelected(null); setMenu(false); }
    };
    window.addEventListener('keydown',key); return () => window.removeEventListener('keydown',key);
  }, []);
  useEffect(() => {
    document.body.style.overflow = palette || selected || (data && intro && !reduced) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [palette,selected,data,intro,reduced]);
  async function submit(e) {
    e.preventDefault(); const form = e.currentTarget; setSending(true); setStatus(''); setStatusType('');
    try {
      const r = await fetch('/api/contact',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.fromEntries(new FormData(form))) });
      const result = await r.json(); if (!r.ok) throw Error(result.error);
      setStatus(result.message); setStatusType('success'); form.reset();
    } catch (err) { setStatus(err.message || 'Unable to send your message.'); setStatusType('error'); }
    finally { setSending(false); }
  }
  if (!data) return <div className="loading">{error || 'Loading portfolio…'}</div>;
  const { profile:p, projects } = data;
  const categories = ['All', ...new Set(projects.map(v => v.category))];
  return <MotionConfig reducedMotion="user"><div className={ambient && !reduced ? 'portfolioMotion' : 'portfolioMotion ambientPaused'}>
    <CursorAccent/>
    <motion.div className="scrollProgress" style={{ scaleX: progress }}/>
    <AnimatePresence>{intro && !reduced && <OpeningSequence key="opening" onFinish={finishIntro}/>}</AnimatePresence>
    <StudioHeader profile={p} menu={menu} setMenu={setMenu} dark={dark} setDark={setDark} setPalette={setPalette} setQuery={setQuery}/>
    <main>
      <section className="hero wrap" id="home" ref={heroRef}>
        <motion.div className="heroCopy" initial={{opacity:0,y:26}} animate={intro && !reduced ? {opacity:0,y:26} : {opacity:1,y:0}} transition={{duration:.8, ease:[.22,1,.36,1]}}>
          <div className="availability"><i/> OPEN TO OPPORTUNITIES</div>
          <p className="hello">Hello, I’m</p>
          <h1><span className="nameLine"><motion.span initial={{y:'105%'}} animate={{y: intro && !reduced ? '105%' : '0%'}} transition={{duration:.8, ease:[.22,1,.36,1]}}>Shravana</motion.span></span>
            <span className="nameLine"><motion.em initial={{y:'105%'}} animate={{y: intro && !reduced ? '105%' : '0%'}} transition={{duration:.8, delay:.1, ease:[.22,1,.36,1]}}>Shinagari.</motion.em></span></h1>
          <div className="focus"><span>FIELD OF WORK</span><b>{p.role}</b></div>
          <p className="intro">{p.description}</p>
          <div className="actions flex flex-wrap">
            <MagneticLink className="primary" href="/Shravana_Shinagari_Resume.pdf" download><ArrowDownToLine size={17}/> Download résumé</MagneticLink>
            <MagneticLink className="secondary studioCTA" href="#projects">View projects <ArrowRight size={17}/></MagneticLink>
            <a className="secondary" href="/Shravana_Shinagari_Resume.pdf" target="_blank" rel="noreferrer"><FileText size={17}/> View résumé</a>
          </div>
          <div className="socials flex flex-wrap">
            <a href={p.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a>
            <a href={p.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a>
          </div>
        </motion.div>
        <motion.div className="portraitArea" style={{ y: reduced ? 0 : portraitY }} initial={{opacity:0,scale:.94}} animate={intro && !reduced ? {opacity:0,scale:.94} : {opacity:1,scale:1}} transition={{duration:1, ease:[.22,1,.36,1]}}>
          <div className="portraitOrbit orbitOne"/><div className="portraitOrbit orbitTwo"/>
          <div className="portraitFrame"><img src="/portrait.jpeg" alt="Shravana Shinagari"/></div>
          <div className="portraitNote"><span className="noteIcon"><Code2 size={19}/></span><div><small>DEVELOPER PROFILE</small><b>Java · Python · Web</b></div></div>
          <Sparkles className="portraitSpark" size={24}/>
        </motion.div>
      </section>
      <div className="heroFoot wrap"><a href="#about"><ArrowDown size={15}/> Explore my journey</a>
        {!reduced && <button className="ambientToggle" onClick={() => setAmbient(!ambient)}>{ambient ? <Pause size={13}/> : <Play size={13}/>} {ambient ? 'Pause ambient motion' : 'Play ambient motion'}</button>}
        <span>PORTFOLIO / 2026</span></div>
      <div className="skillMarquee" aria-hidden="true"><div className="marqueeTrack">
        {[0,1].map(copy => <div className="marqueeGroup" key={copy}>{['Java','Spring Boot','Python','Flask','MySQL','Full-Stack Development'].map(skill => <span key={skill}><Sparkles size={15}/> {skill}</span>)}</div>)}
      </div></div>
      <motion.section {...reveal} id="about" className="section wrap aboutStudio">
        <div className="eyebrow">01 / INTRODUCTION</div><h2>About <em>me.</em></h2>
        <div className="aboutGrid">
          <div className="panel aboutText"><p>{p.about}</p><span className="location">● &nbsp; {p.location}</span>
            <div className="aboutStats"><CountUp value={projects.length} label="Projects"/><CountUp value={p.certifications.length} label="Certifications"/><CountUp value={p.education.length} label="Education milestones"/></div>
          </div>
          <div className="panel education"><GraduationCap size={24}/><h3>Education</h3>
            {p.education.map(e => <div className="eduItem" key={e.title}><small>{e.period} · {e.grade}</small><b>{e.title}</b><p>{e.place}</p></div>)}
          </div>
        </div>
      </motion.section>
      <motion.section {...reveal} id="skills" className="section wrap">
        <div className="eyebrow">02 / TECHNICAL TOOLKIT</div><h2>Technical <em>skills.</em></h2>
        <div className="skillGrid">{p.skills.map((s,i) => <motion.article className="panel skill" key={s.title}
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: i * .07 }}>
          <small>0{i+1}</small><h3>{s.title}</h3><div className="chips flex flex-wrap">{s.items.map(v => <span key={v}>{v}</span>)}</div>
        </motion.article>)}</div>
      </motion.section>
      <motion.section {...reveal} id="projects" className="section wrap">
        <div className="eyebrow">03 / SELECTED WORK</div><h2>Featured <em>projects.</em></h2>
        <div className="filters flex flex-wrap">{categories.map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>
        <ProjectShowcase key={filter} projects={projects.filter(v => filter === 'All' || v.category === filter)} onSelect={setSelected}/>
      </motion.section>
      <motion.section {...reveal} id="experience" className="section wrap">
        <div className="eyebrow">04 / PROFESSIONAL JOURNEY</div><h2>Experience<em>.</em></h2>
        <div className="milestoneGrid">{p.experience.map(v => <article className="panel milestone" key={v.title}><BriefcaseBusiness size={22}/><div><small>{v.period}</small><h3>{v.title}</h3><b>{v.issuer}</b><p>{v.description}</p></div></article>)}</div>
      </motion.section>
      <motion.section {...reveal} id="certifications" className="section wrap">
        <div className="eyebrow">05 / LEARNING & RECOGNITION</div><h2>Certifications <em>& honors.</em></h2>
        <div className="milestoneGrid">{p.certifications.map(v => <article className="panel milestone" key={v.title}><BookOpen size={22}/><div><h3>{v.title}</h3><p>{v.issuer}</p>{v.url && <a className="textButton" href={v.url} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={15}/></a>}</div></article>)}
          {p.achievements.map(v => <article className="panel milestone" key={v.title}><Trophy size={22}/><div><h3>{v.title}</h3><p>{v.issuer}</p><p>{v.description}</p></div></article>)}</div>
      </motion.section>
      <motion.section {...reveal} id="contact" className="section wrap contact">
        <div><div className="eyebrow">06 / GET IN TOUCH</div><h2>Let’s <em>connect.</em></h2><p className="sectionIntro">Have a role or opportunity in mind? I’d love to hear from you.</p>
          <a className="textButton" href={'mailto:'+p.email}>{p.email} <ArrowUpRight size={16}/></a>
          <div className="socials flex flex-wrap">
            <a href={p.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a>
            <a href={p.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a>
          </div>
        </div>
        <form className="panel contactForm" onSubmit={submit} onInput={() => { if (status) { setStatus(''); setStatusType(''); } }}>
          <label>Name<input name="name" required maxLength="100" placeholder="Your name"/></label>
          <label>Email<input name="email" type="email" required maxLength="254" placeholder="you@example.com"/></label>
          <label>Message<textarea name="message" required maxLength="5000" rows="4" placeholder="Your message"/></label>
          <button className="primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <ArrowRight size={16}/></button>
          {status && <p role="status" className={'formFeedback ' + statusType}>{status}</p>}
        </form>
      </motion.section>
    </main>
    <footer className="footer"><div className="wrap">© {new Date().getFullYear()} {p.name}<a href="#home">Back to top ↑</a></div></footer>
    {(palette || selected) && <div className="overlay" onClick={() => {setPalette(false);setSelected(null);}}>
      <div className="dialog panel" role="dialog" aria-modal="true" aria-label={palette ? 'Search sections' : 'Project details'} onClick={e => e.stopPropagation()}>
        <button className="close" aria-label="Close" onClick={() => {setPalette(false);setSelected(null);}}><X size={19}/></button>
        {palette ? <><h3>Search portfolio</h3><input autoFocus placeholder="Find a section…" value={query} onChange={e => setQuery(e.target.value)}/>
          <div className="results">{sections.filter(([s]) => s.toLowerCase().includes(query.toLowerCase())).map(([s,id]) => <a href={'#'+id} key={id} onClick={() => setPalette(false)}>{s}<ChevronRight size={16}/></a>)}
            {!sections.some(([s]) => s.toLowerCase().includes(query.toLowerCase())) && <p>No matching sections.</p>}</div></> :
          <><div className="eyebrow">{selected.category}</div><h3>{selected.title}</h3><p>{selected.subtitle}</p><p>{selected.details}</p>
            <div className="chips flex flex-wrap">{selected.stack.map(s => <span key={s}>{s}</span>)}</div>
            {selected.url && <a className="textButton" href={selected.url} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={16}/></a>}</>}
      </div>
    </div>}
  </div></MotionConfig>;
}
createRoot(document.getElementById('root')).render(<App/>);
