import{useState}from'react'
import{PROJECTS,IS_SAMPLE}from'../data/projects'
import{BASE,inr}from'../data/pricing'
import{WHATSAPP_CONTACTS}from'../config/whatsapp'
import Modal from'./Modal'
import{BrainCircuit,Code2,Cpu,Lightbulb}from'lucide-react'
const art={Web:Code2,['AI & ML']:BrainCircuit,IoT:Cpu}
export default function Catalog({cat,setCat,email}){
 const[q,setQ]=useState(''),[view,setView]=useState(null),[ideaMode,setIdeaMode]=useState('')
 const list=PROJECTS.filter(p=>(cat==='All'||p.cat===cat)&&[p.title,p.desc,p.cat,...p.tech].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 const contactOptions=message=><div className="row contact-options">{WHATSAPP_CONTACTS.map(contact=><a className="btn" key={contact.id} href={`https://wa.me/${contact.number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">WhatsApp {contact.name}<small>+91 {contact.number.slice(2,7)} {contact.number.slice(7)}</small></a>)}<a className="btn ghost" href={`mailto:${email}?subject=${encodeURIComponent('Project enquiry for Jaera')}&body=${encodeURIComponent(message)}`}>Email Jaera</a></div>
 return <section id="projects" className="wrap">
  <p className="eyebrow">Explore codebases</p><h2>Featured Student Projects</h2>
    {IS_SAMPLE&&<p>Project examples to help you shape an idea. Message us to discuss a similar build.</p>}
  <div className="tools">{['All','Web','AI & ML','IoT'].map(c=><button key={c} className={'chip'+(c===cat?' on':'')} aria-pressed={c===cat} onClick={()=>setCat(c)}>{c}</button>)}
  <input type="search" aria-label="Search projects" placeholder="Search projects" value={q} onChange={e=>setQ(e.target.value)}/></div>
  <div className="grid">{list.map(p=><article className="card lift" key={p.id}>
    <div className="thumb"><span className="badge">{p.cat}</span>{(()=>{const Icon=art[p.cat]||Code2;return <Icon aria-hidden="true" size={40} strokeWidth={1.6}/>})()}</div>
   <h3>{p.title}</h3><p>{p.desc}</p><small>{p.tech.join(' · ')}</small>
  <p><span className="tag">{p.level}</span> {IS_SAMPLE?'Project example':`From ${inr(BASE)}`}</p>
  <div className="row"><button className="btn ghost" onClick={()=>setView(p)}>View Details</button></div>
  </article>)}</div>
  {!list.length&&<p>No projects match. Try another keyword or choose All.</p>}
  <div className="grid idea-grid"><article className="card lift">
    <div className="thumb"><span className="badge">Custom Project</span><Lightbulb aria-hidden="true" size={40} strokeWidth={1.6}/></div>
   <h3>Have your own idea?</h3><p>Looking for something that is not in the catalog? Tell us what you want to build.</p>
   <small>Custom scope · Technology discussion · Personalized estimate</small>
   <p><span className="tag">Made to order</span> Estimate after discussion</p>
  <div className="row"><button className="btn ghost" onClick={()=>setIdeaMode('details')}>View Details</button></div>
  </article></div>
  {view&&<Modal title={view.title} close={()=>setView(null)}>
   <p>{view.desc}</p><p><b>Technologies:</b> {view.tech.join(', ')}</p><ul>{view.features.map(f=><li key={f}>{f}</li>)}</ul>
   <p><b>Difficulty:</b> {view.level}{IS_SAMPLE?' · Project example':` · From ${inr(BASE)}`}</p>
  {IS_SAMPLE&&<p>This is an example project, not an available codebase.</p>}
  </Modal>}
  {ideaMode&&<Modal title="Have your own project idea?" close={()=>setIdeaMode('')}>
   <p>Tell us what you want to build. We can discuss the scope, technology, and pricing with you.</p>
   {contactOptions('Hey! I got an idea. Do you have time to discuss?')}
  </Modal>}
 </section>}
