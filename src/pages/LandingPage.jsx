import { useState, useEffect } from "react";
import { FEATURES, TESTIMONIALS, FAQS, FOOTER } from "../constants/index.jsx";

/* ══════════════════════════════════════════════════════════
   LANDING PAGE
══════════════════════════════════════════════════════════ */
export function LandingPage({ onRegister }) {
  const [openFaq,setOpenFaq]=useState(null);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const h=()=>setScrolled(window.scrollY>60);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h);},[]);
  return (
    <div style={{fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#1a1a1a"}}>
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:scrolled?"rgba(255,255,255,0.97)":"transparent",backdropFilter:scrolled?"blur(10px)":"none",boxShadow:scrolled?"0 1px 20px rgba(0,0,0,0.08)":"none",transition:"all 0.3s",padding:"0 40px",display:"flex",alignItems:"center",justifyContent:"space-between",height:"68px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
          <span style={{fontSize:"26px",fontWeight:"800",color:scrolled?"#e23744":"#fff",letterSpacing:"-0.5px",transition:"color 0.3s"}}>Feastoo</span>
          <span style={{fontSize:"10px",color:scrolled?"#999":"rgba(255,255,255,0.7)",borderTop:`1px solid ${scrolled?"#ddd":"rgba(255,255,255,0.4)"}`,paddingTop:"3px",marginLeft:"4px",letterSpacing:"1px"}}>— restaurant partner —</span>
        </div>
        <button onClick={onRegister}
          style={{padding:"9px 24px",borderRadius:"24px",border:scrolled?"2px solid #e23744":"2px solid #fff",background:"transparent",color:scrolled?"#e23744":"#fff",fontWeight:"700",fontSize:"14px",cursor:"pointer",transition:"all 0.2s"}}
          onMouseEnter={e=>{e.target.style.background="#e23744";e.target.style.color="#fff";e.target.style.borderColor="#e23744";}}
          onMouseLeave={e=>{e.target.style.background="transparent";e.target.style.color=scrolled?"#e23744":"#fff";e.target.style.borderColor=scrolled?"#e23744":"#fff";}}>
          Login
        </button>
      </nav>

      {/* HERO — full 4K restaurant image with bottom fade */}
      <div style={{position:"relative",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",overflow:"hidden",background:"#0a0a0a"}}>

        {/* 4K restaurant background image — vibrant fine-dining interior */}
        <div style={{
          position:"absolute",inset:0,
          backgroundImage:"url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2400&q=90')",
          backgroundSize:"cover",
          backgroundPosition:"center 40%",
          transform:"scale(1.03)",
          transition:"transform 8s ease",
        }}/>

        {/* Top dark vignette — keeps text readable */}
        <div style={{
          position:"absolute",inset:0,
          background:"linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.0) 75%)",
        }}/>

        {/* Bottom fade to white — seamlessly blends into next section */}
        <div style={{
          position:"absolute",
          bottom:0,left:0,right:0,
          height:"45%",
          background:"linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 60%, rgba(255,255,255,1) 100%)",
        }}/>

        {/* Content */}
        <div style={{position:"relative",textAlign:"center",padding:"0 20px",maxWidth:"700px",marginBottom:"80px"}}>
          <h1 style={{fontSize:"clamp(36px,6vw,64px)",fontWeight:"800",color:"#fff",lineHeight:1.15,marginBottom:"28px",letterSpacing:"-1px",textShadow:"0 2px 24px rgba(0,0,0,0.4)"}}>
            Partner with Feastoo and<br/><span style={{color:"#ff6b6b"}}>grow your business</span>
          </h1>
          <div style={{display:"inline-flex",alignItems:"center",gap:"12px",background:"rgba(0,0,0,0.35)",backdropFilter:"blur(16px)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"50px",padding:"12px 24px",marginBottom:"36px"}}>
            <span style={{background:"#e23744",borderRadius:"50%",width:"32px",height:"32px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"16px",flexShrink:0}}>%</span>
            <div style={{textAlign:"left"}}><div style={{color:"#fff",fontWeight:"700",fontSize:"15px"}}>0% commission for 1st month!</div><div style={{color:"rgba(255,255,255,0.65)",fontSize:"12px"}}>Only valid for new restaurant partners</div></div>
          </div>
          <button onClick={onRegister} style={{display:"block",width:"100%",maxWidth:"340px",margin:"0 auto",padding:"18px 40px",background:"#e23744",color:"#fff",border:"none",borderRadius:"12px",fontSize:"18px",fontWeight:"700",cursor:"pointer",boxShadow:"0 8px 32px rgba(226,55,68,0.5)",transition:"all 0.2s"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 12px 40px rgba(226,55,68,0.6)";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 8px 32px rgba(226,55,68,0.5)";}}>
            Register your restaurant
          </button>
        </div>
      </div>

      {/* GET STARTED */}
      <div style={{background:"#fff",padding:"60px 40px"}}>
        <div style={{maxWidth:"900px",margin:"0 auto"}}>
          <div style={{background:"#fff",borderRadius:"20px",boxShadow:"0 4px 40px rgba(0,0,0,0.08)",padding:"40px 48px"}}>
            <h2 style={{fontSize:"26px",fontWeight:"700",marginBottom:"8px"}}>Get started: It only takes 10 minutes</h2>
            <p style={{color:"#777",marginBottom:"32px",fontSize:"15px"}}>Please keep these documents and details ready for a smooth sign-up</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px 40px"}}>
              {["PAN card","GST number, if applicable","FSSAI license","Menu and profile food image","Bank account details"].map((item,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:"12px"}}>
                  <div style={{width:"22px",height:"22px",borderRadius:"50%",background:"#19c37d",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><span style={{color:"#fff",fontSize:"12px",fontWeight:"700"}}>✓</span></div>
                  <span style={{fontSize:"15px",color:"#333"}}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* WHY PARTNER */}
      <div style={{background:"#fafafa",padding:"80px 40px"}}>
        <div style={{maxWidth:"1000px",margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"60px",display:"flex",alignItems:"center",gap:"20px",justifyContent:"center"}}>
            <div style={{flex:1,height:"1px",background:"#e0e0e0",maxWidth:"200px"}}/>
            <h2 style={{fontSize:"clamp(22px,4vw,34px)",fontWeight:"800",margin:0}}>Why should you partner with Feastoo?</h2>
            <div style={{flex:1,height:"1px",background:"#e0e0e0",maxWidth:"200px"}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"40px"}}>
            {FEATURES.map((f,i)=>(
              <div key={i} style={{textAlign:"center",padding:"32px 24px",borderRadius:"16px",background:"#fff",boxShadow:"0 2px 20px rgba(0,0,0,0.06)",transition:"transform 0.2s,box-shadow 0.2s"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px)";e.currentTarget.style.boxShadow="0 12px 40px rgba(0,0,0,0.1)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 2px 20px rgba(0,0,0,0.06)";}}>
                <div style={{display:"flex",justifyContent:"center",marginBottom:"20px"}}>{f.icon}</div>
                <h3 style={{fontSize:"17px",fontWeight:"700",marginBottom:"12px"}}>{f.title}</h3>
                <p style={{color:"#777",fontSize:"14px",lineHeight:1.6}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{background:"#eef2f8",padding:"80px 40px"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <h2 style={{textAlign:"center",fontSize:"clamp(22px,4vw,34px)",fontWeight:"800",marginBottom:"48px"}}>Restaurant success stories</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"}}>
            {TESTIMONIALS.map((t,i)=>(
              <div key={i} style={{background:"#fff",borderRadius:"16px",padding:"28px",boxShadow:"0 2px 16px rgba(0,0,0,0.06)",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                <p style={{color:"#444",fontSize:"14px",lineHeight:1.7,marginBottom:"24px"}}>"{t.text}"</p>
                <div style={{display:"flex",alignItems:"center",gap:"12px",borderTop:"1px solid #f0f0f0",paddingTop:"20px"}}>
                  <div style={{width:"44px",height:"44px",borderRadius:"50%",background:t.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"700",fontSize:"14px",flexShrink:0}}>{t.avatar}</div>
                  <div><div style={{fontWeight:"700",fontSize:"14px"}}>{t.name}</div><div style={{color:"#999",fontSize:"12px"}}>{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div style={{background:"#fff",padding:"80px 40px"}}>
        <div style={{maxWidth:"760px",margin:"0 auto"}}>
          <h2 style={{textAlign:"center",fontSize:"clamp(22px,4vw,34px)",fontWeight:"800",marginBottom:"48px"}}>Frequently asked questions</h2>
          {FAQS.map((faq,i)=>(
            <div key={i} style={{borderBottom:"1px solid #f0f0f0"}}>
              <button onClick={()=>setOpenFaq(openFaq===i?null:i)} style={{width:"100%",textAlign:"left",padding:"22px 0",background:"none",border:"none",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"16px"}}>
                <span style={{fontSize:"15px",fontWeight:"600",color:"#1a1a1a",lineHeight:1.4}}>{faq.q}</span>
                <span style={{color:"#e23744",fontSize:"20px",flexShrink:0,transform:openFaq===i?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s"}}>⌄</span>
              </button>
              <div style={{maxHeight:openFaq===i?"200px":"0",overflow:"hidden",transition:"max-height 0.3s ease"}}>
                <p style={{padding:"0 0 20px 0",color:"#666",fontSize:"14px",lineHeight:1.7,margin:0}}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:"#e23744",padding:"60px 40px",textAlign:"center"}}>
        <h2 style={{color:"#fff",fontSize:"28px",fontWeight:"800",marginBottom:"8px"}}>Ready to grow your restaurant?</h2>
        <p style={{color:"rgba(255,255,255,0.8)",marginBottom:"28px",fontSize:"15px"}}>Join lakhs of restaurant partners on Feastoo</p>
        <button onClick={onRegister} style={{padding:"16px 44px",background:"#fff",color:"#e23744",border:"none",borderRadius:"12px",fontSize:"16px",fontWeight:"700",cursor:"pointer"}}>Register your restaurant</button>
      </div>

      {/* FOOTER */}
      <footer style={{background:"#f8f8f8",padding:"60px 40px 30px"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"40px",marginBottom:"48px"}}>
            <div><div style={{fontSize:"26px",fontWeight:"800",color:"#e23744",marginBottom:"4px"}}>Feastoo</div><div style={{fontSize:"10px",color:"#999",letterSpacing:"1px"}}>— restaurant partner —</div></div>
            {Object.entries(FOOTER).map(([s,links])=>(
              <div key={s}><h4 style={{fontSize:"11px",letterSpacing:"1.5px",color:"#999",marginBottom:"16px",fontWeight:"700"}}>{s}</h4>
                <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                  {links.map(l=><a key={l} href="#" style={{color:"#555",fontSize:"13px",textDecoration:"none"}} onMouseEnter={e=>e.target.style.color="#e23744"} onMouseLeave={e=>e.target.style.color="#555"}>{l}</a>)}
                </div>
              </div>
            ))}
            <div><h4 style={{fontSize:"11px",letterSpacing:"1.5px",color:"#999",marginBottom:"16px",fontWeight:"700"}}>CONTACT</h4>
              <a href="mailto:merchantonboarding@Feastoo.com" style={{display:"flex",alignItems:"center",gap:"8px",background:"#fff",border:"1px solid #e8e8e8",borderRadius:"8px",padding:"10px 14px",color:"#333",textDecoration:"none",fontSize:"13px"}}>✉ merchantonboarding@Feastoo.com</a>
            </div>
          </div>
          <div style={{borderTop:"1px solid #e8e8e8",paddingTop:"24px",color:"#aaa",fontSize:"12px",textAlign:"center"}}>
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. 2008-2024 © Feastoo™ Ltd. All rights reserved.
          </div>
        </div>
      </footer>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0;}`}</style>
    </div>
  );
}