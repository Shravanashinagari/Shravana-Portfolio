import React, { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight, Monitor } from 'lucide-react';

export function MagneticLink({ children, className, ...props }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18 });
  const sy = useSpring(y, { stiffness: 240, damping: 18 });
  function move(e) {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * .16);
    y.set((e.clientY - r.top - r.height / 2) * .2);
  }
  return <motion.a className={className} style={{ x: sx, y: sy }} onPointerMove={move}
    onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

export function CursorAccent() {
  const reduced = useReducedMotion();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 28 });
  const sy = useSpring(y, { stiffness: 350, damping: 28 });
  const opacity = useMotionValue(0);
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const move = e => { if (e.pointerType === 'mouse') { x.set(e.clientX); y.set(e.clientY); opacity.set(1); } };
    const leave = () => opacity.set(0);
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); window.removeEventListener('blur', leave); };
  }, [reduced, x, y, opacity]);
  if (reduced) return null;
  return <motion.div className="cursorAccent" aria-hidden="true" style={{ x: sx, y: sy, opacity }}/>;
}

export function CountUp({ value, label }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const number = useMotionValue(value);
  const display = useRef(null);
  useEffect(() => {
    if (!visible || reduced) { number.set(value); if (display.current) display.current.textContent = String(value).padStart(2, '0'); return; }
    number.set(0);
    const subscription = number.on('change', n => { if (display.current) display.current.textContent = String(Math.round(n)).padStart(2, '0'); });
    const animation = animate(number, value, { duration: .9, ease: 'easeOut' });
    return () => { animation.stop(); subscription(); };
  }, [visible, reduced, number, value]);
  return <div className="stat" ref={ref} aria-label={value + ' ' + label}><b ref={display} aria-hidden="true">{String(value).padStart(2, '0')}</b><span>{label}</span></div>;
}

// Original interface studies based on the supplied project descriptions.
export function ProjectPreview({ art, title, compact = false }) {
  return <div className={'interfacePreview ' + art + (compact ? ' compact' : '')} role="img" aria-label={title + ' interface concept'}>
    <div className="previewBackdrop"/>
    {art === 'recall' ? <div className="previewWindow recallWindow" aria-hidden="true">
      <div className="previewChrome"><i/><i/><i/><span>recall / workspace</span></div>
      <div className="recallLayout"><div className="previewSidebar"><b>R.</b><i/><i/><i/></div>
        <div className="recallContent"><small>STUDY WORKSPACE</small><strong>Review deck</strong>
          <div className="flashcard"><span>FLASHCARD</span><b>Question & answer</b><i/></div>
          <div className="previewBars"><i/><i/><i/><i/><i/><i/><i/><i/></div>
        </div></div>
    </div> : art === 'route' ? <div className="previewWindow routeWindow" aria-hidden="true">
      <div className="previewChrome"><i/><i/><i/><span>evision / planner</span></div>
      <div className="mapCanvas"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="#b7cbb9" strokeWidth="9"><path d="M-20 36L120 70 220 18 420 75"/><path d="M20 210L135 90 285 125 410 20"/><path d="M0 135L110 150 195 100 340 200"/><path d="M160 0L175 80 240 200"/></g>
        <path d="M-10 180L90 130 150 130 210 65 290 65 380 25" fill="none" stroke="#537d69" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <g fill="#537d69" stroke="#fff" strokeWidth="3"><circle cx="90" cy="130" r="7"/><circle cx="210" cy="65" r="7"/><circle cx="380" cy="25" r="7"/></g>
      </svg><div className="mapLabel"><b>Route planner</b><span>Trip details</span></div></div>
    </div> : art === 'tensile' ? <div className="previewWindow tensileWindow" aria-hidden="true">
      <div className="previewChrome"><i/><i/><i/><span>tensile / dashboard</span></div>
      <div className="tensileCanvas">
        <div className="tensileHeading"><small>MATERIAL TESTING</small><b>Live load trace</b></div>
        <svg viewBox="0 0 300 105" preserveAspectRatio="none">
          <g stroke="#d8dce8" strokeWidth="1"><path d="M0 20H300M0 45H300M0 70H300M0 95H300M50 0V105M110 0V105M170 0V105M230 0V105M290 0V105"/></g>
          <path d="M0 94L28 91 49 82 72 66 95 49 120 37 147 28 175 24 200 25 223 32 250 45 271 67 300 90V105H0Z" fill="#9ca9ce" opacity=".3"/>
          <path d="M0 94L28 91 49 82 72 66 95 49 120 37 147 28 175 24 200 25 223 32 250 45 271 67 300 90" fill="none" stroke="#687ba9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div> : <div className="previewWindow abstractWindow" aria-hidden="true">
      <div className="previewChrome"><i/><i/><i/><span>project / interface</span></div>
      <div className="abstractArt"><Monitor size={54}/><div><i/><i/><i/></div></div>
    </div>}
    <span className="conceptLabel">Interface concept <ArrowUpRight size={11}/></span>
  </div>;
}

