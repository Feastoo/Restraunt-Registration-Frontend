import { Overlay } from "./Overlay.jsx";

/* ══════════════════════════════════════════════════════════
   MODAL — Documents Required
══════════════════════════════════════════════════════════ */
export function DocsModal({ onClose }) {
  return (
    <Overlay onClose={onClose} maxW={520}>
      {/* illustration */}
      <div style={{background:"#e8eef8",borderRadius:"16px 16px 0 0",padding:"36px 32px 28px",display:"flex",alignItems:"center",justifyContent:"center",gap:"24px"}}>
        {/* doc cards illustration */}
        <div style={{position:"relative",width:"220px",height:"140px"}}>
          <div style={{position:"absolute",left:0,top:20,background:"#fff",borderRadius:"8px",padding:"10px 14px",width:"120px",boxShadow:"0 4px 16px rgba(0,0,0,0.1)"}}>
            <div style={{width:"60px",height:"6px",background:"#dde3f0",borderRadius:"3px",marginBottom:"6px"}}/>
            <div style={{width:"80px",height:"6px",background:"#dde3f0",borderRadius:"3px",marginBottom:"6px"}}/>
            <div style={{width:"40px",height:"6px",background:"#dde3f0",borderRadius:"3px"}}/>
            <div style={{width:"50px",height:"36px",background:"#c8d8f0",borderRadius:"4px",marginTop:"8px"}}/>
          </div>
          <div style={{position:"absolute",left:"60px",top:0,background:"#fff",borderRadius:"8px",padding:"10px 14px",width:"120px",boxShadow:"0 4px 16px rgba(0,0,0,0.1)"}}>
            <div style={{width:"50px",height:"50px",background:"#d4e4f8",borderRadius:"4px",marginBottom:"8px"}}/>
            <div style={{width:"70px",height:"6px",background:"#dde3f0",borderRadius:"3px",marginBottom:"4px"}}/>
            <div style={{width:"50px",height:"6px",background:"#dde3f0",borderRadius:"3px"}}/>
          </div>
          {/* phone with verified badge */}
          <div style={{position:"absolute",right:0,top:10,background:"#222",borderRadius:"16px",width:"64px",height:"110px",padding:"6px",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{background:"#fff",borderRadius:"10px",width:"52px",height:"90px",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:"4px"}}>
              <div style={{width:"30px",height:"20px",background:"#e8f0fe",borderRadius:"3px"}}/>
              <div style={{background:"#19c37d",color:"#fff",borderRadius:"12px",padding:"2px 8px",fontSize:"9px",fontWeight:"700",display:"flex",alignItems:"center",gap:"3px"}}>✓ Verified</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{padding:"28px 32px"}}>
        <h3 style={{fontSize:"17px",fontWeight:"700",marginBottom:"20px",lineHeight:1.4}}>Please be ready with the following for a smooth registration</h3>
        <div style={{display:"flex",flexDirection:"column",gap:"14px",marginBottom:"28px"}}>
          {[
            {label:"PAN card", sub:null},
            {label:"FSSAI license", sub:<>Don't have a FSSAI license? <a href="https://legalsewa.co.in/fssai/?https://legalsewa.co.in/fssai/&utm_source=google_ads&utm_medium={adname}&utm_campaign=FSSAI&utm_content={adgroupname}&utm_keyword=fssai%20certificate&utm_matchtype=e&campaign_id=22641862528&ad_group_id=189025615108&ad_id=756263813400&gad_source=1&gad_campaignid=22641862528&gbraid=0AAAAA-F8QK1mRjaZp0MGLoPoQzHYbfSB-&gclid=Cj0KCQjw2YDQBhD_ARIsAE1qeSe3VjXwb8mU7LgHnOtLrhjtto8DWkSkThy8VOka7Bd5Y1oLiOBiv7oaAq7IEALw_wcB" target="_blank" style={{color:"#1a6de0",fontWeight:"600"}}>Apply here.</a></>},
            {label:"Bank account details", sub:null},
            {label:"GST number, if applicable", sub:null},
            {label:"Menu and profile food image", sub:<>What is profile food image? <a href="#" style={{color:"#1a6de0",fontWeight:"600"}}>Refer here.</a></>},
          ].map((item,i)=>(
            <div key={i}>
              <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
                <div style={{width:"22px",height:"22px",borderRadius:"50%",background:"#19c37d",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{color:"#fff",fontSize:"12px",fontWeight:"700"}}>✓</span>
                </div>
                <span style={{fontSize:"15px",fontWeight:"600",color:"#1a1a1a"}}>{item.label}</span>
              </div>
              {item.sub && <p style={{marginLeft:"34px",fontSize:"12px",color:"#888",marginTop:"3px"}}>{item.sub}</p>}
            </div>
          ))}
        </div>
        <button onClick={onClose} style={{width:"100%",padding:"15px",background:"#1a6de0",color:"#fff",border:"none",borderRadius:"10px",fontSize:"16px",fontWeight:"700",cursor:"pointer"}}>Okay</button>
      </div>
    </Overlay>
  );
}