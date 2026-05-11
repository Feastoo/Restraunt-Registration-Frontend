/* ══════════════════════════════════════════════════════════
   OVERLAY — Base modal wrapper
══════════════════════════════════════════════════════════ */
export function Overlay({ onClose, children, maxW=500 }) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"}} onClick={onClose}>
      <div style={{background:"#fff",borderRadius:"20px",width:"100%",maxWidth:maxW,position:"relative",boxShadow:"0 24px 64px rgba(0,0,0,0.2)",maxHeight:"90vh",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}