import { useState } from "react";
import { Overlay } from "./Overlay.jsx";
import { TextInput } from "../ui/index.jsx";

/* ══════════════════════════════════════════════════════════
   MODAL — Referrer Email
══════════════════════════════════════════════════════════ */
export function ReferrerModal({ onClose }) {
  const [email,setEmail]=useState("");
  return (
    <Overlay onClose={onClose} maxW={420}>
      <div style={{padding:"28px 32px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"22px"}}>
          <h3 style={{fontSize:"18px",fontWeight:"700"}}>Email ID of referrer</h3>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:"22px",cursor:"pointer",color:"#666"}}>×</button>
        </div>
        <TextInput placeholder="Email id" value={email} onChange={setEmail} type="email" />
        <button onClick={onClose} style={{width:"100%",padding:"15px",background:"#1a6de0",color:"#fff",border:"none",borderRadius:"10px",fontSize:"16px",fontWeight:"700",cursor:"pointer",marginTop:"20px"}}>Okay</button>
      </div>
    </Overlay>
  );
}