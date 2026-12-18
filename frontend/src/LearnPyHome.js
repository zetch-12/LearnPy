import React from 'react';
import chapters from './chapters.json';
import './css/learnpy.css';
export default function LearnPyHome({user, pages}) {
  const all = chapters.flatMap(c => c.pages);
  const completed = p => user.pagesProgress?.[p.slug]?.step_name === 'final_text';
  const count = all.filter(completed).length;
  const current = pages[user.pageSlug] && user.pageSlug !== 'loading_placeholder' ? user.pageSlug : all[0]?.slug;
  const [dark,setDark] = React.useState(() => localStorage.getItem('learnpy-theme') === 'dark');
  function toggle(){ localStorage.setItem('learnpy-theme',dark?'light':'dark'); setDark(!dark); }
  return <div className={'lp-home '+(dark?'lp-dark':'')}>
    <aside className="lp-sidebar"><a className="lp-logo" href="#home"><span>Py</span> LearnPy</a><small>WORKSPACE</small><a className="lp-active" href="#home">Dashboard</a><a href="#toc">Course library</a><a href="#ide">Python playground</a><div className="lp-foot">GInnoTech Solutions<br/>Built on futurecoder</div></aside>
    <main className="lp-main"><header><div>YOUR LEARNING SPACE</div><button onClick={toggle}>{dark?'Light mode':'Dark mode'}</button></header><h1>Learn Python by doing.</h1><p>Build confidence, one line of code at a time.</p>
    <section className="lp-hero"><div><small>PYTHON FUNDAMENTALS</small><h2>Continue your learning journey</h2><p>Interactive lessons, real Python code and instant feedback.</p><a className="lp-button" href={'#'+current}>Continue learning →</a></div><div className="lp-code"><span># Your next adventure</span><br/>print("Hello, LearnPy!")</div></section>
    <section className="lp-stats"><article><small>LESSONS COMPLETED</small><strong>{count} / {all.length}</strong></article><article><small>COURSE PROGRESS</small><strong>{all.length?Math.round(count/all.length*100):0}%</strong><progress value={count} max={all.length||1}/></article><article><small>LEARNING MODULES</small><strong>{chapters.length}</strong></article></section>
    <div className="lp-section"><h2>Explore the curriculum</h2><a href="#toc">All lessons →</a></div><div className="lp-grid">{chapters.map((c,i)=><a className="lp-card" key={i} href={'#'+c.pages[0]?.slug}><small>MODULE {String(i+1).padStart(2,'0')}</small><h3>{c.title}</h3><p>{c.pages.filter(completed).length} of {c.pages.length} lessons completed</p><progress value={c.pages.filter(completed).length} max={c.pages.length||1}/><span>Open module →</span></a>)}</div></main></div>;
}
