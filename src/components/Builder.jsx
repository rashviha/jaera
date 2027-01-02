import{useState}from'react'
import{BASE,ADDONS,inr}from'../data/pricing'
import Modal from'./Modal'
const WA=import.meta.env.VITE_WHATSAPP_NUMBER
export default function Builder({project,email}){
 const[sel,setSel]=useState([]),[open,setOpen]=useState(false),[msg,setMsg]=useState('')
 const items=ADDONS.filter(a=>sel.includes(a.id))
 const total=BASE+items.reduce((s,a)=>s+a.price,0)
 const send=e=>{e.preventDefault()
  const d=new FormData(e.target)
  const order=['Jaera order request',`Name: ${d.get('name')}`,`Contact: ${d.get('contact')}`,`Project: ${project.title} (${project.id})`,`Working Codebase: ${inr(BASE)}`,...items.map(a=>`${a.name}: ${inr(a.price)}`),`Total: ${inr(total)}`].join('\n')
  if(e.nativeEvent.submitter.value==='email'){window.location.href=`mailto:${email}?subject=${encodeURIComponent('Jaera checkout request')}&body=${encodeURIComponent(order)}`;return}
  if(WA){window.open(`https://wa.me/${WA}?text=${encodeURIComponent(order)}`,'_blank','noopener');setMsg('Press send in WhatsApp to submit your request. No payment has been taken.')}
  else setMsg('Ordering is not set up yet, so nothing was sent. Copy your summary:\n\n'+order)}
 return <section id="builder" className="wrap">
  <div className="center"><p className="eyebrow">Modular pricing</p><h2>Build Your Project Package</h2><p>Start with the working codebase and add only what you need for submission.</p></div>
  <div className="cols">
   <div><div className="item base"><b aria-hidden>&lt;/&gt;</b><span><b>Working Codebase</b><small>Complete runnable source code and README.</small></span><em className="badge">INCLUDED</em><span className="base-price"><b>{inr(BASE)}</b><small>May differ for larger projects.</small></span></div>
   {ADDONS.map(a=><label className="item" key={a.id} title={a.desc}><input type="checkbox" checked={sel.includes(a.id)} onChange={()=>setSel(s=>s.includes(a.id)?s.filter(i=>i!==a.id):[...s,a.id])}/><span><b>{a.name}</b><small>{a.desc}</small></span><b>+{inr(a.price)}</b></label>)}</div>
   <aside className="summary" id="summary"><h3>Package Summary</h3><p>{project?project.title:'No project selected'}</p>
    <dl><div><dt>Working Codebase</dt><dd>{inr(BASE)}</dd></div>{items.map(a=><div key={a.id}><dt>{a.name}</dt><dd>{inr(a.price)}</dd></div>)}</dl>
    <div className="total" aria-live="polite">Total Estimate<strong key={total}>{inr(total)}</strong></div>
    <button className="btn" onClick={()=>{if(project){setMsg('');setOpen(true)}else document.getElementById('projects').scrollIntoView()}}>{project?'Proceed to Checkout':'Choose a project first'}</button>
    <button className="link" onClick={()=>setSel([])} disabled={!sel.length}>Clear Optional Add-ons</button></aside>
  </div>
  {open&&<Modal title="Checkout request" close={()=>setOpen(false)}><p>{project.title}: {inr(total)}</p><ul><li>Working Codebase {inr(BASE)}</li>{items.map(a=><li key={a.id}>{a.name} {inr(a.price)}</li>)}</ul>
  <form onSubmit={send}><input name="name" required placeholder="Your name" aria-label="Your name"/><input name="contact" required placeholder="Phone or email" aria-label="Phone or email"/><button className="btn" value="whatsapp">{WA?'Send on WhatsApp':'Prepare summary'}</button><button className="btn ghost" value="email">Email Jaera</button></form>
   <p className="msg" role="status">{msg}</p></Modal>}
 </section>}
