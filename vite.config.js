import react from '@vitejs/plugin-react'
import{defineConfig}from'vite'
const csp="default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; form-action 'self'; frame-src 'none'; upgrade-insecure-requests"
const productionPolicy={name:'production-policy',transformIndexHtml:html=>html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="'+csp+'"><meta name="referrer" content="strict-origin-when-cross-origin">')}
export default defineConfig(({command})=>({base:'/jaera/',plugins:[react(),...(command==='build'?[productionPolicy]:[])]}))
