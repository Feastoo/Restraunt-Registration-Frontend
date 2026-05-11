import { Overlay } from "./Overlay.jsx";

/* ══════════════════════════════════════════════════════════
   MODAL — Service Selection
══════════════════════════════════════════════════════════ */
export function ServiceSelectModal({ onClose, onSelect }) {
  const services = [
    { id:"both", title:"Both food delivery & dining", desc:"List your restaurant on both the delivery and dining sections", bg:"#fff8f5", border:"#ffe0cc",
      icon:<svg viewBox="0 0 80 80" width="72" height="72" fill="none"><rect width="80" height="80" rx="16" fill="#fff3ee"/><rect x="16" y="26" width="28" height="38" rx="4" fill="#e07b39"/><text x="24" y="52" fontSize="16" fontWeight="800" fill="#fff" fontFamily="Arial">Z</text><ellipse cx="54" cy="38" rx="12" ry="8" fill="#f5a623"/><rect x="44" y="38" width="20" height="18" rx="3" fill="#f5a623"/><text x="48" y="52" fontSize="12" fontWeight="800" fill="#fff" fontFamily="Arial">Z</text></svg> },
    { id:"delivery", title:"Food delivery only", desc:"List your restaurant in the delivery section only", bg:"#faf7f3", border:"#e8ddd0",
      icon:<svg viewBox="0 0 80 80" width="72" height="72" fill="none"><rect width="80" height="80" rx="16" fill="#f5f0eb"/><rect x="22" y="18" width="36" height="48" rx="5" fill="#c4924a"/><rect x="26" y="22" width="28" height="40" rx="3" fill="#d4a464"/><text x="32" y="50" fontSize="20" fontWeight="800" fill="#fff" fontFamily="Arial">Z</text></svg> },
    { id:"dining", title:"Dining only", desc:"List your restaurant in the dining section only", bg:"#fffdf5", border:"#f0e8c0",
      icon:<svg viewBox="0 0 80 80" width="72" height="72" fill="none"><rect width="80" height="80" rx="16" fill="#fffbf0"/><ellipse cx="40" cy="48" rx="22" ry="8" fill="#f5a623" opacity="0.3"/><ellipse cx="40" cy="42" rx="20" ry="14" fill="#f5a623"/><ellipse cx="40" cy="38" rx="14" ry="8" fill="#ffc84a"/><rect x="36" y="20" width="8" height="18" rx="4" fill="#e09020"/></svg> },
  ];
  return (
    <Overlay onClose={onClose}>
      <div style={{padding:"32px"}}>
        <button onClick={onClose} style={{position:"absolute",top:"16px",right:"20px",background:"none",border:"none",fontSize:"24px",cursor:"pointer",color:"#666"}}>×</button>
        <h2 style={{fontSize:"20px",fontWeight:"800",color:"#1a1a1a",marginBottom:"24px",paddingRight:"32px",lineHeight:1.3}}>Select the service you want to register for</h2>
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {services.map(s=>(
            <div key={s.id}
              style={{background:s.bg,border:`1.5px solid ${s.border}`,borderRadius:"14px",padding:"18px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer",transition:"all 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="#e23744";e.currentTarget.style.boxShadow="0 4px 20px rgba(226,55,68,0.1)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=s.border;e.currentTarget.style.boxShadow="none";}}
              onClick={()=>onSelect(s.id,s.title)}>
              <div style={{flex:1}}>
                <div style={{fontWeight:"700",fontSize:"15px",color:"#1a1a1a",marginBottom:"4px"}}>{s.title}</div>
                <div style={{color:"#888",fontSize:"13px",marginBottom:"10px",lineHeight:1.4}}>{s.desc}</div>
                <span style={{color:"#1a6de0",fontSize:"13px",fontWeight:"600"}}>Register now</span>
              </div>
              <div style={{marginLeft:"16px",flexShrink:0}}>{s.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </Overlay>
  );
}