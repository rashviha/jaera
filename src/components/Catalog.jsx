import{useState}from'react'
import{PROJECTS,IS_SAMPLE}from'../data/projects'
import{BASE,inr}from'../data/pricing'
import Modal from'./Modal'
const art={Web:'</>',['AI & ML']:'↗',IoT:'⌘'}
export default function Catalog({cat,setCat,choose}){
 const[q,setQ]=useState(''),[view,setView]=useState(null)
 const list=PROJECTS.filter(p=>(cat==='All'||p.cat===cat)&&[p.title,p.desc,p.cat,...p.tech].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 return <section id="projects" className="wrap">
  <p className="eyebrow">Explore codebases</p><h2>Featured Student Projects</h2>
  {IS_SAMPLE&&<p>Sample listings for preview. They are not yet available for purchase.</p>}
  <div className="tools">{['All','Web','AI & ML','IoT'].map(c=><button key={c} className={'chip'+(c===cat?' on':'')} aria-pressed={c===cat} onClick={()=>setCat(c)}>{c}</button>)}
  <input type="search" aria-label="Search projects" placeholder="Search projects" value={q} onChange={e=>setQ(e.target.value)}/></div>
  <div className="grid">{list.map(p=><article className="card lift" key={p.id}>
   <div className="thumb"><span className="badge">{p.cat}</span><b aria-hidden>{art[p.cat]}</b></div>
   <h3>{p.title}</h3><p>{p.desc}</p><small>{p.tech.join(' · ')}</small>
   <p><span className="tag">{p.level}</span> From {inr(BASE)}</p>
   <div className="row"><button className="btn ghost" onClick={()=>setView(p)}>View Details</button><button className="btn" onClick={()=>choose(p)}>Customize</button></div>
  </article>)}</div>
  {!list.length&&<p>No projects match. Try another keyword or choose All.</p>}
  {view&&<Modal title={view.title} close={()=>setView(null)}>
   <p>{view.desc}</p><p><b>Technologies:</b> {view.tech.join(', ')}</p><ul>{view.features.map(f=><li key={f}>{f}</li>)}</ul>
   <p><b>Difficulty:</b> {view.level} · <b>From</b> {inr(BASE)}</p>
   <button className="btn" onClick={()=>{setView(null);choose(view)}}>Customize Project</button></Modal>}
 </section>}
