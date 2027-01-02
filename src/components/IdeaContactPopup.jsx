import{useState}from'react'
import Modal from'./Modal'
import{WHATSAPP_CONTACTS}from'../config/whatsapp'

export default function IdeaContactPopup({email}){
 const[open,setOpen]=useState(true)
 const contact=WHATSAPP_CONTACTS.find(item=>item.id==='general-enquiries')
 const message='Hey! I got an idea. Do you have time to discuss?'
 if(!open)return null
 return <Modal title="Have your own project idea?" close={()=>setOpen(false)}>
  <p>Tell us what you want to build. We can discuss the scope, technology, and pricing with you.</p>
  <div className="row"><a className="btn" href={`https://wa.me/${contact.number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
  <a className="btn ghost" href={`mailto:${email}?subject=${encodeURIComponent('Project idea for Jaera')}&body=${encodeURIComponent(message)}`}>Email Jaera</a></div>
 </Modal>
}