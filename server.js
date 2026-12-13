const express=require("express");
const Database=require("better-sqlite3");
const path=require("path");
const crypto=require("crypto");
const app=express(), db=new Database(path.join(__dirname,"data","certificates.sqlite"));
const ADMIN_KEY=process.env.ADMIN_KEY||"change-this-key";
db.exec(`CREATE TABLE IF NOT EXISTS certificates(
 id INTEGER PRIMARY KEY, num_attest TEXT UNIQUE NOT NULL, hashcode TEXT UNIQUE NOT NULL,
 matricule TEXT NOT NULL, nom TEXT NOT NULL, prenom TEXT NOT NULL,
 naissance TEXT NOT NULL, date_ajout TEXT NOT NULL, date_annulation TEXT DEFAULT ''
)`);
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.get("/api/verify",(req,res)=>{
 const {num_attest,hashcode}=req.query;
 if(!num_attest||!hashcode)return res.status(400).json({error:"Paramètres de vérification manquants."});
 const row=db.prepare("SELECT num_attest,matricule,nom,prenom,naissance,date_ajout,date_annulation FROM certificates WHERE num_attest=? AND hashcode=?").get(num_attest,hashcode);
 if(!row)return res.status(404).json({error:"Attestation introuvable ou code de vérification invalide."});
 res.json({...row,authentique:!row.date_annulation});
});
app.post("/api/admin/certificates",(req,res)=>{
 if(req.get("x-admin-key")!==ADMIN_KEY)return res.status(401).json({error:"Non autorisé."});
 const {num_attest,hashcode,matricule,nom,prenom,naissance,date_ajout}=req.body||{};
 if(![num_attest,hashcode,matricule,nom,prenom,naissance,date_ajout].every(x=>typeof x==="string"&&x.trim()))return res.status(400).json({error:"Champs obligatoires manquants."});
 try{db.prepare("INSERT INTO certificates(num_attest,hashcode,matricule,nom,prenom,naissance,date_ajout) VALUES(?,?,?,?,?,?,?)").run(num_attest,hashcode,matricule,nom,prenom,naissance,date_ajout);res.json({ok:true});}
 catch(e){res.status(409).json({error:"Numéro ou code déjà utilisé."});}
});
app.listen(process.env.PORT||3000,()=>console.log("CASNOS-VERIF prêt sur le port "+(process.env.PORT||3000)));
