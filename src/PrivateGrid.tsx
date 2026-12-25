import { useEffect, useMemo, useRef, useState } from "react"

// Keep the unlocked document on an opaque origin. Only sizing and filter
// preferences cross the boundary; the parent never runs the preview's code.
const bridge = `
<style>
html,body{margin:0;padding:0;max-width:none;overflow:hidden;background:transparent}
body{display:flow-root;color:#f5f5f6}
body>h1,body>p{display:none}
body main{margin:0;gap:28px 22px}
body main>header{border:none;padding-top:0}
body main>header .tools :is(label,button){box-sizing:border-box;min-height:40px;display:inline-flex;align-items:center;justify-content:center;overflow:hidden}
body main>header .tools input{width:100%;height:100%;margin:0;cursor:pointer}
body main>header .tools label:focus-within{outline:none}
body main>header .tools :is(label:has(input:focus-visible),button:focus-visible){outline:2px solid #263725;outline-offset:-4px}
body main article{min-width:0;content-visibility:auto;contain-intrinsic-height:auto 340px}
body main h2{font-family:Georgia,serif;font-size:clamp(20px,2vw,25px);font-weight:600}
body main .demo{border:1px solid #8883}
body [hidden]{display:none!important}
body.light{color:#17171a}
body.light p,body.light small{color:#53535a}
</style>
<script>
{
 const main=document.querySelector("main") || document.body
 let rows=[]
 let total=0
 let shown=0
 const index=new Map()
 let query=""
 const normalize=value=>value.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase()
 function report(){
   parent.postMessage({type:"preview-size",height:Math.ceil(document.body.getBoundingClientRect().height),total,shown},"*")
 }
 window.addEventListener("message", event=>{
   if(event.source!==parent||event.data?.type!=="preview-filter")return
   query=event.data.query
   const {light}=event.data
   document.body.classList.toggle("light",light)
   filter()
 })
 function rebuild(){
   rows=Array.from(main.children)
   index.clear()
   let title=""
   for(const el of rows){
     if(el.tagName==="HEADER")title=el.querySelector("h2")?.textContent||""
     if(el.tagName==="ARTICLE"){
       index.set(el,normalize([title,el.id,el.querySelector("h2")?.textContent,el.querySelector("p")?.textContent].join(" ")))
     }
   }
   total=index.size
   filter()
 }
 function filter(){
   const words=normalize(query).split(/\\s+/)
   shown=0
   let matches=false
   for(let i=rows.length-1;i>=0;i--){
     const el=rows[i]
     if(el.tagName==="HEADER"){
       if(el.hidden===matches)el.hidden=!matches
       matches=false
     }else if(index.has(el)){
       const text=index.get(el)
       const visible=words.every(w=>text.includes(w))
       if(el.hidden===visible)el.hidden=!visible
       if(visible){matches=true;shown++}
     }
   }
   report()
 }
 new MutationObserver(rebuild).observe(main,{childList:true})
 new ResizeObserver(report).observe(document.body)
 rebuild()
}
<\/script>`

export function PrivateGrid({
  html,
  query,
  light,
  empty,
}: {
  html: string
  query: string
  light: boolean
  empty: string
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const source = useMemo(() => html + bridge, [html])
  const [missing, setMissing] = useState(false)
  function sync() {
    frame.current?.contentWindow?.postMessage({ type: "preview-filter", query, light }, "*")
  }
  useEffect(() => {
    function measure(event: MessageEvent) {
      const node = frame.current
      if (!node || event.source !== node.contentWindow || event.data?.type !== "preview-size")
        return
      const { height, total, shown } = event.data
      if (!Number.isSafeInteger(height) || height < 0 || height > 150000) return
      if (node.style.height !== height + "px") node.style.height = height + "px"
      setMissing(total > 0 && shown === 0)
    }
    window.addEventListener("message", measure)
    return () => window.removeEventListener("message", measure)
  }, [])
  useEffect(sync, [query, light])
  return (
    <>
      <iframe
        title="Dev New"
        className="privateGrid"
        ref={frame}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        srcDoc={source}
        onLoad={sync}
      />
      {missing && (
        <section className="empty" role="status">
          <h2>{empty}</h2>
        </section>
      )}
    </>
  )
}
