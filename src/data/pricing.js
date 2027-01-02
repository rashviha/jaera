// PDF mockup prices are estimates; confirm final amounts before launch.
export const BASE = 2500
export const ADDONS = [
 ['ppt','PPT Presentation Deck','Editable slide deck for college reviews.',500],
 ['report','Project Report','Formatted thesis documentation.',800],
 ['guide','Setup & Code Guide','Installation and architecture walkthrough.',400],
 ['demo','Live Demo Session','One-on-one working walkthrough.',700],
 ['viva','Viva Voce FAQ Pack','Key questions and answers for viva preparation.',600]
].map(([id,name,desc,price])=>({id,name,desc,price}))
export const inr = n => '₹' + n.toLocaleString('en-IN')
