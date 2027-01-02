import{useEffect,useState}from'react'
import{WHATSAPP_CONTACTS}from'../config/whatsapp'

export default function WhatsAppContact(){
 const[open,setOpen]=useState(false)
 useEffect(()=>{
  if(!open)return
  const onKeyDown=e=>{if(e.key==='Escape')setOpen(false)}
  window.addEventListener('keydown',onKeyDown)
  return()=>window.removeEventListener('keydown',onKeyDown)
 },[open])
 return <div className="wa-contact">
  <div id="wa-contact-panel" className={'wa-panel'+(open?' open':'')} role="dialog" aria-labelledby="wa-contact-title" aria-hidden={!open}>
    <button className="wa-close" aria-label="Close contacts" onClick={()=>setOpen(false)}>×</button>
    <h3 id="wa-contact-title">Chat with Jaera</h3>
    <p>Have a question? Choose the right contact below.</p>
    {WHATSAPP_CONTACTS.map(contact=><div className="wa-option" key={contact.id}>
     <h4>{contact.name}</h4>
     <a className="btn wa-action" href={`https://wa.me/${contact.number}?text=${encodeURIComponent(contact.message)}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
    </div>)}
  </div>
    <button className="wa-fab" type="button" aria-label="Chat with Jaera on WhatsApp" aria-expanded={open} aria-controls="wa-contact-panel" onClick={()=>setOpen(v=>!v)}>
   <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L3.8 20l1.3-4.1a8.2 8.2 0 1 1 15.1-4.4Z"/>
    <path d="M8.8 8.4c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.4-1.7-1.4-1.2-2.3-2.7-2.5-3.7-.2-.7 0-1.5.4-2Z"/>
   </svg>
  </button>
 </div>
}
