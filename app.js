const params=new URLSearchParams(location.search);
const num=params.get("num_attest"), hash=params.get("hashcode");
const details=document.getElementById("details"), error=document.getElementById("error"), status=document.getElementById("status");
function put(id,value){document.getElementById(id).textContent=value||"/";}
(async()=>{
 if(!num||!hash){status.hidden=true;document.querySelector("h2").hidden=true;error.hidden=false;error.textContent="Lien de vérification incomplet.";return;}
 try{
  const response=await fetch(`/api/verify?num_attest=${encodeURIComponent(num)}&hashcode=${encodeURIComponent(hash)}`);
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||"Vérification impossible.");
  put("matricule",data.matricule);put("num",data.num_attest);put("nom",data.nom);
  put("prenom",data.prenom);put("naissance",data.naissance);put("ajout",data.date_ajout);
  put("annulation",data.date_annulation||"/");
  if(!data.authentique){status.textContent="Attestation annulée";status.style.color="#c96f75";}
  details.hidden=false;
 }catch(e){status.hidden=true;document.querySelector("h2").hidden=true;error.hidden=false;error.textContent=e.message;}
})();