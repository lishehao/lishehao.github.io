import {useEffect,useRef,useState} from 'react';
import '@fontsource/anton';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/600.css';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/500.css';
import './daybook.css';
import {PocketPlanet} from './pocket/PocketPlanet.jsx';
import {ProjectGallery} from './ProjectGallery.jsx';
import {FieldNotes} from './FieldNotes.jsx';
import {followSection,isPlainClick,languageFromPath,languageURL,navigateTo} from './navigation.js';
import {observeReveal} from './reveal.js';

// "Curious" wobbles in; the second half lands letter by letter.
function AboutHeadline({zh}){
 const lead=zh?'先好奇，':'Curious,',land=zh?'再把它做出来。':'concrete.';
 return <h2 aria-label={zh?'先好奇，再把它做出来。':'Curious, then concrete.'}><span className="about-lead" aria-hidden="true">{lead}</span>{zh?null:<> <span className="about-then" aria-hidden="true">then</span> </>}<span className={zh?'about-land':'about-land about-land--word'} aria-hidden="true">{[...land].map((letter,i)=><span key={i} style={{'--i':i}}>{letter}</span>)}</span></h2>;
}

export function DaybookPortfolio(){
 const [lang,setLang]=useState(()=>languageFromPath(location.pathname)),zh=lang==='zh';
 const about=useRef(null);
 useEffect(()=>{const el=about.current;return observeReveal(el,[[el,el]]);},[]);
 useEffect(()=>{document.documentElement.lang=zh?'zh-CN':'en';document.title=zh?'李佘昊 Shehao Li · 经历与项目':'Shehao Li · Experience and Projects';},[zh]);
 useEffect(()=>{
  const previous=history.scrollRestoration;
  const restore=()=>{
   setLang(languageFromPath(location.pathname));
   navigateTo(location.hash.slice(1)||'top',{history:false,behavior:'instant',focus:false});
  };
  history.scrollRestoration='manual';
  const initial=requestAnimationFrame(()=>{
   if(location.hash)navigateTo(location.hash.slice(1),{history:false,behavior:'instant',focus:false});
  });
  addEventListener('popstate',restore);
  addEventListener('hashchange',restore);
  return()=>{
   cancelAnimationFrame(initial);
   removeEventListener('popstate',restore);
   removeEventListener('hashchange',restore);
   history.scrollRestoration=previous;
  };
 },[]);
 function switchLanguage(event){
  if(!isPlainClick(event))return;
  event.preventDefault();
  const next=zh?'en':'zh';
  history.pushState(null,'',languageURL(location.href,next));
  setLang(next);
 }
 return <main className="daybook">
  <header id="top" className="daybook-header" tabIndex={-1}>
   <a className="daybook-wordmark" href="#top" onClick={followSection}>SHEHAO LI</a>
   <nav aria-label={zh?'主导航':'Primary navigation'}><a href="#experience" onClick={followSection}>{zh?'经历':'Experience'}</a><a href="#work" onClick={followSection}>{zh?'项目':'Projects'}</a><a href={zh?'/resume/zh/':'/resume/'}>{zh?'简历':'Resume'}</a><a href="#about" onClick={followSection}>{zh?'关于':'About'}</a></nav>
   <div className="daybook-header__links"><a className="daybook-github" href="https://github.com/lishehao" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.73 2.65 1.23 3.29.94.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.25-5.13-5.55 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.16A10.7 10.7 0 0 1 12 6.13c.95 0 1.9.13 2.8.38 2.14-1.45 3.08-1.16 3.08-1.16.61 1.55.23 2.69.11 2.98.72.79 1.15 1.8 1.15 3.03 0 4.32-2.64 5.26-5.15 5.54.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg><span>GitHub</span></a><a className="daybook-language" href={zh?'/':'/zh/'} onClick={switchLanguage} aria-label={zh?'Switch to English':'切换为中文'}>{zh?'EN':'中文'}</a></div>
  </header>
  <PocketPlanet lang={lang}/>
  <FieldNotes lang={lang}/>
  <ProjectGallery lang={lang}/>
  <section ref={about} id="about" className="daybook-about" tabIndex={-1}>
   <div><AboutHeadline zh={zh}/><img className="daybook-about__keeper" src="/assets/rooms/about.webp" width="400" height="553" alt="" loading="lazy" decoding="async"/></div>
   <div className="daybook-about__body"><p>{zh?'加州大学圣地亚哥分校数学-计算机专业，2025 年从社会学转来。我在实验室、实习和测试台上做的事，都是在看起来已经做完的系统里找没做完的地方。读完硕士，我打算做 agent 系统评测与可靠性方向的工程师。':'Math-CS at UC San Diego; I switched from sociology in 2025. In a lab, at two internships and on a test bench, my work has been finding the part of a system that looks finished but is not. After my master’s, I plan to work as an engineer on the evaluation and reliability of agent systems.'}</p><a href="https://github.com/lishehao" target="_blank" rel="noreferrer">GitHub / lishehao ↗</a><a href={zh?'/resume/zh/':'/resume/'}>{zh?'查看简历 ↗':'Resume ↗'}</a><a href={zh?'/zh/about/':'/about/'}>{zh?'完整经历 ↗':'Full background ↗'}</a></div>
   <a className="daybook-top" href="#top" onClick={followSection}>{zh?'回到顶部':'Back to top'}</a>
  </section>
  <footer className="daybook-footer"><span>© {new Date().getFullYear()} Shehao Li</span></footer>
 </main>;
}
