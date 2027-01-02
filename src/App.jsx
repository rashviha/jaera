import{useEffect,useState}from'react'
import Catalog from'./components/Catalog'
import Modal from'./components/Modal'
import IdeaContactPopup from'./components/IdeaContactPopup'
import WhatsAppContact from'./components/WhatsAppContact'
import{BookOpen,Code2,Headset,Presentation}from'lucide-react'
const NAV=[['projects','Projects'],['how-it-works','How It Works'],['faq','FAQ']]
const MAIL=import.meta.env.VITE_CONTACT_EMAIL||'jaera.d2d@gmail.com'
const SOCIAL=[] // {name,url}
const FAQS=[
 ['How much do projects cost?','Projects start from ₹2.5k. Contact us to discuss your idea, scope, and final price.'],
 ['Are the featured projects available to buy?','They are examples. Contact us to discuss a similar project or share an idea of your own.'],
 ['What will I receive?','We will confirm the project scope, deliverables, and delivery method with you before you proceed.'],
 ['Can I ask for help with setup or viva preparation?','Contact us with what you need, and we will discuss the available support.'],
 ['Can I request project customisation?','Yes. Contact us with your requirements so we can discuss scope and availability.'],
 ['How do I contact Jaera?',MAIL?`Email ${MAIL}.`:'Contact details will be published soon.']]
const Btn=({to,ghost,children})=><a className={'btn'+(ghost?' ghost':'')} href={'#'+to}>{children}</a>
export default function App(){
 const[menu,setMenu]=useState(false),[active,setActive]=useState(''),[cat,setCat]=useState('All'),[faq,setFaq]=useState(0),[legal,setLegal]=useState('')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');setActive(e.target.id)}}),{rootMargin:'-30% 0px -60%'});document.querySelectorAll('section').forEach(s=>o.observe(s));return()=>o.disconnect()},[])
 const links=NAV.map(([id,n])=><a key={id} href={'#'+id} className={active===id?'on':''} onClick={()=>setMenu(false)}>{n}</a>)
 return <>
 <header><div className="wrap bar"><a href="#top" className="brand"><img src={import.meta.env.BASE_URL+"logo.png"} alt=""/>Jaera</a>
  <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button>
    <nav className={menu?'open':''}>{links}<Btn to="contact">Contact Us</Btn></nav></div></header>
 <main id="top">
 <section className="wrap hero"><div className="cols">
    <div className="enter"><p className="eyebrow">Jaera · student projects</p><h1>Working code for your dream project</h1><p>Projects start from ₹2.5k. Explore the featured projects below or contact us to discuss an idea of your own.</p>
     <div className="row"><Btn to="projects">Explore projects</Btn><Btn to="contact" ghost>Contact us to learn more</Btn></div>
     <ul className="facts"><li>From ₹2.5k</li><li>Complete source code</li><li>Project support</li></ul></div>
  <div className="frame"><img src={import.meta.env.BASE_URL+"mascot.png"} alt="Two student mascots in seed costumes with a laptop"/></div></div>
 </section>
 <Catalog cat={cat} setCat={setCat} email={MAIL}/>
 <section id="how-it-works" className="band"><div className="wrap center"><h2>From idea to project delivery</h2><ol className="steps">{[['Browse projects','Explore the featured examples below.'],['Tell us what you need','Contact us about a listed project or your own idea.'],['Confirm the details','We will discuss scope, pricing, and delivery with you.']].map(([t,d],i)=><li key={t}><b>0{i+1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
 <section className="wrap"><h2 className="center">Support for the project you need to deliver</h2><div className="grid four">{[[Code2,'Working codebase','Runnable source code and README documentation.'],[Presentation,'Presentation materials','Optional slides and formatted project report.'],[BookOpen,'Setup and viva support','Guides to help you run and explain your project.'],[Headset,'One-to-one walkthrough','Optional live demo session for your project.']].map(([Icon,t,d])=><div className="card lift" key={t}><Icon className="icon" aria-hidden="true" size={24} strokeWidth={1.7}/><h3>{t}</h3><p>{d}</p></div>)}</div></section>
 <section id="faq" className="wrap narrow"><h2>Frequently Asked Questions</h2>{FAQS.map(([q,a],i)=><div className={'faq'+(faq===i?' open':'')} key={q}><button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}>{q}<span>+</span></button><div><p>{a}</p></div></div>)}</section>
 <section className="wrap center"><h2>What do you want to build?</h2><p>Browse project examples or contact us about an idea that is not listed.</p><div className="row mid"><Btn to="projects">Explore projects</Btn><Btn to="contact" ghost>Contact us to learn more</Btn></div></section>
 </main>
 <footer id="contact"><div className="wrap"><div className="brand"><img src={import.meta.env.BASE_URL+"logo.png"} alt=""/>Jaera</div><div className="footer-row"><p>Draft-to-Deploy: project codebases for students, with only the extras you need.</p><nav>{links}</nav></div>
  <p>Contact:<br/><a href={'mailto:'+MAIL}>{MAIL}</a><br/><a href="tel:+917604929142">+91 76049 29142</a><br/><a href="tel:+919962556041">+91 99625 56041</a> {SOCIAL.map(s=><a key={s.url} href={s.url}>{s.name}</a>)}</p>
  {['Privacy Policy','Terms and Conditions'].map(t=><button className="link" key={t} onClick={()=>setLegal(t)}>{t}</button>)}<p>© {new Date().getFullYear()} Jaera</p></div></footer>
 {legal&&<Modal title={legal} close={()=>setLegal('')}><p>This document has not been published yet.</p></Modal>}
 <IdeaContactPopup email={MAIL}/>
 <WhatsAppContact/>
 </>}
