import {useEffect,useRef} from 'react';
import {fieldNotes,fieldNow} from './fieldNotes.js';
import {followSection} from './navigation.js';
import {observeReveal} from './reveal.js';
import './fieldNotes.css';

export function FieldNotes({lang}){
 const zh=lang==='zh',L=zh?1:0,scope=useRef(null);
 useEffect(()=>{
  const el=scope.current;
  const items=[...el.querySelectorAll('.field-entry, .field-quote, .field-now')];
  return observeReveal(el,items.map(item=>[item,item]),{threshold:.12});
 },[]);
 return <section ref={scope} id="experience" className="field-notes" aria-labelledby="experience-title" tabIndex={-1}>
  <header className="field-notes__head">
   <p className="field-notes__kicker">{zh?'现场笔记 · 2025 至今':'Field notes · 2025 to now'}</p>
   <h2 id="experience-title" data-section-heading tabIndex={-1}>{zh?'经历':'Experience'}</h2>
   <p className="field-notes__lede">{zh?'四个地方，同一个习惯：在看起来已经做完的系统里，找出没做完的地方。':'Four places, one habit: looking for the part of a system that looks finished but is not.'}</p>
  </header>
  <blockquote className="field-quote">
   <p>{zh?<>帖子看起来没问题。<br/><em>日志可不这么说。</em></>:<>The post looked fine.<br/><em>The log did not.</em></>}</p>
   <footer>{zh?'DMYH，GUI agent 的一次运行，2026':'DMYH, one run of a GUI agent, 2026'}</footer>
  </blockquote>
  <ol className="field-notes__list">
   {fieldNotes.map(entry=><li key={entry.id} id={`experience-${entry.id}`} className={`field-entry field-entry--${entry.id}`}>
    <div className="field-entry__meta">
     <span className="field-entry__year" aria-hidden="true">{entry.year}</span>
     <h3>{entry.org[L]}</h3>
     <p className="field-entry__role">{entry.role[L]}</p>
     <p className="field-entry__when">{entry.when[L]}</p>
     <p className="field-entry__context">{entry.context[L]}</p>
     {entry.illustration&&<img className="field-entry__keeper" src="/assets/rooms/checks.webp" width="640" height="542" alt="" loading="lazy" decoding="async"/>}
    </div>
    <div className="field-entry__stories">
     {entry.stories.map((story,i)=><article key={i} className="field-story">
      <span className="field-story__number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
      <h4>{story.title[L]}</h4>
      <p>{story.body[L]}</p>
      <ul className="field-story__stamps" aria-label={zh?'结果':'Outcomes'}>{story.stamps.map((stamp,j)=><li key={j} style={{'--tilt':`${[-1.6,1.1,-.6,1.8][j%4]}deg`,'--n':j}}>{stamp[L]}</li>)}</ul>
      {story.link&&<a className="field-story__link" href={story.link.href} onClick={followSection}>{story.link.label[L]}</a>}
     </article>)}
     {entry.extra&&<p className="field-entry__extra">{entry.extra[L]}</p>}
    </div>
   </li>)}
  </ol>
  <aside className="field-now" aria-labelledby="field-now-title">
   <p className="field-now__tag">{zh?'进行中':'In progress'}</p>
   <h3 id="field-now-title">{fieldNow.title[L]}</h3>
   <p>{fieldNow.body[L]}</p>
  </aside>
 </section>;
}
