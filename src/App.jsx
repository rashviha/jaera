import{useEffect,useState}from'react'
import Catalog from'./components/Catalog'
import Builder from'./components/Builder'
import Modal from'./components/Modal'
import WhatsAppContact from'./components/WhatsAppContact'
const NAV=[['projects','Projects'],['builder','Build Package'],['how-it-works','How It Works'],['faq','FAQ']]
const MAIL=import.meta.env.VITE_CONTACT_EMAIL||'jaera.d2d@gmail.com'
const SOCIAL=[] // {name,url}
const FAQS=[
 ['What is included in the ₹2,500 base package?','Complete working source code, a runnable project and README documentation.'],
 ['Can I purchase additional deliverables separately?','Add-ons are chosen on top of the base codebase package. Ask us about other arrangements.'],
 ['Will I receive the complete source code?','Yes. The base package includes the complete source code.'],
 ['How will I receive my project?','The delivery method is confirmed with you before you pay.'],
 ['Can I get help installing the project?','Add the Setup & Code Guide, or a Live Demo Session for a one-on-one walkthrough.'],
 ['How does the live demo session work?','It is a one-on-one working walkthrough. The time is arranged after your request.'],
 ['Can I request project customisation?','Send us your requirements. Availability and price are confirmed case by case.'],
 ['How do I contact Jaera?',MAIL?`Email ${MAIL}.`:'Contact details will be published soon.']]
const Btn=({to,ghost,children})=><a className={'btn'+(ghost?' ghost':'')} href={'#'+to}>{children}</a>
export default function App(){
 const[menu,setMenu]=useState(false),[active,setActive]=useState(''),[cat,setCat]=useState('All'),[project,setProject]=useState(null),[faq,setFaq]=useState(0),[legal,setLegal]=useState('')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');setActive(e.target.id)}}),{rootMargin:'-30% 0px -60%'});document.querySelectorAll('section').forEach(s=>o.observe(s));return()=>o.disconnect()},[])
 const go=id=>document.getElementById(id).scrollIntoView()
 const choose=p=>{setProject(p);go('builder')}
 const links=NAV.map(([id,n])=><a key={id} href={'#'+id} className={active===id?'on':''} onClick={()=>setMenu(false)}>{n}</a>)
 return <>
 <header><div className="wrap bar"><a href="#top" className="brand"><img src={import.meta.env.BASE_URL+"logo.png"} alt=""/>Jaera</a>
  <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button>
  <nav className={menu?'open':''}>{links}<Btn to="builder">Get Started</Btn></nav></div></header>
 <main id="top">
 <section className="wrap hero"><div className="cols">
  <div className="enter"><span className="pill">DRAFT-TO-DEPLOY • D2D</span><h1>Ship Your semester Project.</h1><p>Working codebases starting at ₹2,500. Add only the PPT, report, setup guide, or viva prep you need.</p>
   <div className="row"><Btn to="builder">Customize Package</Btn><Btn to="projects" ghost>Browse Projects</Btn></div>
   <ul className="facts"><li>₹2,500 Base</li><li>Working Code</li><li>Modular Add-Ons</li></ul></div>
  <div className="frame"><img src={import.meta.env.BASE_URL+"mascot.png"} alt="Two cumin seed student mascots with a laptop and headset"/><span className="float a">Codebase Ready</span><span className="float b">Viva Prep Optional</span></div></div>
  <div className="tools cats">Popular Categories:{[['Web Apps','Web'],['AI & ML','AI & ML'],['IoT & Systems','IoT']].map(([n,c])=><button className="chip" key={c} onClick={()=>{setCat(c);go('projects')}}>{n}</button>)}</div></section>
 <Catalog cat={cat} setCat={setCat} choose={choose} email={MAIL}/>
 <Builder project={project} email={MAIL}/>
 <section id="how-it-works" className="band"><div className="wrap center"><h2>How Draft-to-Deploy Works</h2><ol className="steps">{[['Pick a Project','Choose your codebase.'],['Add Only Extras','PPT, report, or viva prep.'],['Review & Submit','Get files ready to demo.']].map(([t,d],i)=><li key={t}><b>0{i+1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
 <section className="wrap"><h2 className="center">Everything You Need. Nothing You Don't.</h2><div className="grid four">{[['</>','Working Codebase','Get the complete runnable source code.'],['▤','Presentation Ready','Optional PPT and formatted documentation.'],['?','Understand Your Project','Setup guides and viva preparation resources.'],['◎','Personal Guidance','Optional live demonstration assistance.']].map(([i,t,d])=><div className="card lift" key={t}><b className="icon" aria-hidden>{i}</b><h3>{t}</h3><p>{d}</p></div>)}</div></section>
 <section id="faq" className="wrap narrow"><h2>Frequently Asked Questions</h2>{FAQS.map(([q,a],i)=><div className={'faq'+(faq===i?' open':'')} key={q}><button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}>{q}<span>+</span></button><div><p>{a}</p></div></div>)}</section>
 <section className="wrap center"><h2>Your Next Project Starts Here.</h2><p>Choose your project, build your package, and get ready to bring your ideas to life.</p><div className="row mid"><Btn to="projects">Explore Projects</Btn><Btn to="builder" ghost>Build Your Package</Btn></div></section>
 </main>
 <footer><div className="wrap"><div className="brand"><img src={import.meta.env.BASE_URL+"logo.png"} alt=""/>Jaera</div><div className="footer-row"><p>Draft-to-Deploy: project codebases for students, with only the extras you need.</p><nav>{links}</nav></div>
  <p>Contact: <br /> {MAIL?<a href={'mailto:'+MAIL}>{MAIL}</a>:'to be added'} {SOCIAL.map(s=><a key={s.url} href={s.url}>{s.name}</a>)}</p>
  {['Privacy Policy','Terms and Conditions'].map(t=><button className="link" key={t} onClick={()=>setLegal(t)}>{t}</button>)}<p>© {new Date().getFullYear()} Jaera</p></div></footer>
 {legal&&<Modal title={legal} close={()=>setLegal('')}><p>This document has not been published yet.</p></Modal>}
 <WhatsAppContact/>
 </>}
