import{useState}from'react'
import{PROJECTS,IS_SAMPLE}from'../data/projects'
import{ADDONS,BASE,inr}from'../data/pricing'
import{WHATSAPP_CONTACTS}from'../config/whatsapp'
import Modal from'./Modal'
const art={Web:'</>',['AI & ML']:'↗',IoT:'⌘'}
export default function Catalog({cat,setCat,choose,email}){
 const[q,setQ]=useState(''),[view,setView]=useState(null),[ideaMode,setIdeaMode]=useState(''),[ideaAddons,setIdeaAddons]=useState([])
 const list=PROJECTS.filter(p=>(cat==='All'||p.cat===cat)&&[p.title,p.desc,p.cat,...p.tech].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 const contact=WHATSAPP_CONTACTS.find(c=>c.id==='general-enquiries')
 const ideaMessage=['Hey! I got an idea. Do you have time to discuss?',...(ideaAddons.length?[`Add-ons I'd like to discuss: ${ADDONS.filter(a=>ideaAddons.includes(a.id)).map(a=>a.name).join(', ')}`]:[])].join('\n')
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
  <div className="grid idea-grid"><article className="card lift">
   <div className="thumb"><span className="badge">Custom Project</span><b aria-hidden>?</b></div>
   <h3>Have your own idea?</h3><p>Looking for something that is not in the catalog? Tell us what you want to build.</p>
   <small>Custom scope · Technology discussion · Personalized estimate</small>
   <p><span className="tag">Made to order</span> Estimate after discussion</p>
   <div className="row"><button className="btn ghost" onClick={()=>setIdeaMode('details')}>View Details</button><button className="btn" onClick={()=>setIdeaMode('customize')}>Customize</button></div>
  </article></div>
  {view&&<Modal title={view.title} close={()=>setView(null)}>
   <p>{view.desc}</p><p><b>Technologies:</b> {view.tech.join(', ')}</p><ul>{view.features.map(f=><li key={f}>{f}</li>)}</ul>
   <p><b>Difficulty:</b> {view.level} · <b>From</b> {inr(BASE)}</p>
   <button className="btn" onClick={()=>{setView(null);choose(view)}}>Customize Project</button></Modal>}
  {ideaMode&&<Modal title={ideaMode==='details'?'Custom project details':'Customize your idea'} close={()=>setIdeaMode('')}>
   {ideaMode==='details'?<><p>Share an idea that is not listed in Featured Student Projects. We can discuss its scope, technology, and estimate with you before you decide.</p>
    <ul><li>Describe what you want to build</li><li>Discuss features and technology</li><li>Choose any optional add-ons</li></ul>
    <button className="btn" onClick={()=>setIdeaMode('customize')}>Choose Add-ons</button></>:<>
    <p>Select any extras you may need. You can continue without choosing a listed project.</p>
    {ADDONS.map(a=><label className="idea-addon" key={a.id}>
     <input type="checkbox" checked={ideaAddons.includes(a.id)} onChange={()=>setIdeaAddons(s=>s.includes(a.id)?s.filter(i=>i!==a.id):[...s,a.id])}/>
     <span><b>{a.name}</b><small>{a.desc}</small></span><b>+{inr(a.price)}</b>
    </label>)}
    <div className="row"><a className="btn" href={`https://wa.me/${contact.number}?text=${encodeURIComponent(ideaMessage)}`} target="_blank" rel="noopener noreferrer">Discuss my idea on WhatsApp</a>
    <a className="btn ghost" href={`mailto:${email}?subject=${encodeURIComponent('Project idea for Jaera')}&body=${encodeURIComponent(ideaMessage)}`}>Email Jaera</a></div>
   </>}
  </Modal>}
 </section>}
