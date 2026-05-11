import { useState } from "react";
import { LandingPage } from "./pages/LandingPage.jsx";
import { RegistrationPage } from "./pages/RegistrationPage.jsx";
import { ServiceSelectModal } from "./components/modals/ServiceSelectModal.jsx";

/* ══════════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════════ */
export default function App() {
  const [view, setView] = useState("landing");
  const [service, setService] = useState({id:"both",title:"Both food delivery & dining"});

  if(view==="register") return <RegistrationPage serviceType={service.title} serviceId={service.id} onBack={()=>setView("landing")} />;

  return (
    <>
      <LandingPage onRegister={()=>setView("serviceSelect")} />
      {view==="serviceSelect" && (
        <ServiceSelectModal
          onClose={()=>setView("landing")}
          onSelect={(id,title)=>{setService({id,title});setView("register");}}
        />
      )}
    </>
  );
}