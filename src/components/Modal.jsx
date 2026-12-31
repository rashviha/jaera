import{useEffect,useRef,useState}from'react'
export default function Modal({title,close,children}){
 const ref=useRef(),[out,setOut]=useState(false)
 const shut=()=>{setOut(true);setTimeout(close,180)}
 useEffect(()=>{ref.current.showModal()},[])
 return <dialog ref={ref} className={out?'out':''} aria-label={title} onCancel={e=>{e.preventDefault();shut()}} onClick={e=>e.target===ref.current&&shut()}>
  <div className="sheet"><button className="x" aria-label="Close" onClick={shut}>×</button><h3>{title}</h3>{children}</div></dialog>}
