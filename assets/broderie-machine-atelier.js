/* Atelier broderie, données locales intégrées aux sauvegardes. */
function bmEmpty(){return {version:1,threads:[],needles:[],stabilizers:[],frames:[],trials:[],maintenance:[],favorites:[]}}
function bmValidate(value){
 if(!value||typeof value!=="object"||value.version!==1)throw Error("Version de l’atelier de broderie incompatible.");
 const limits={threads:300,needles:100,stabilizers:100,frames:40,trials:200,maintenance:200,favorites:100};
 const result={version:1};
 for(const [key,max] of Object.entries(limits)){
  if(!Array.isArray(value[key])||value[key].length>max)throw Error("Liste de broderie invalide : "+key);
  if(key==="favorites"){if(value[key].some(x=>typeof x!=="string"||!/^[a-z0-9-]{1,60}$/.test(x)))throw Error("Favori invalide.");result[key]=[...new Set(value[key])];continue}
  const ids=new Set();
  result[key]=value[key].map(item=>{
   if(!item||typeof item!=="object"||typeof item.id!=="string"||!/^[a-z0-9-]{1,80}$/.test(item.id)||ids.has(item.id))throw Error("Identifiant de fiche invalide.");
   ids.add(item.id);const fields={id:item.id};
   for(const [f,n] of Object.entries({name:120,brand:100,reference:100,quantity:80,details:3000,date:10})){
    if(typeof item[f]!=="string"||item[f].length>n)throw Error("Champ de broderie invalide : "+f);
    fields[f]=item[f];
   }
   if(!fields.name.trim()|| (fields.date&&!/^\d{4}-\d{2}-\d{2}$/.test(fields.date)))throw Error("Nom ou date invalide.");
   if(key==='threads'){const hex=item.hex??'';if(typeof hex!=='string'||(hex&&!/^#[0-9a-f]{6}$/i.test(hex)))throw Error('Teinte de fil invalide.');fields.hex=hex.toLowerCase()}
   return fields;
  })
 }
 return result;
}
function bmRestore(current,profile,imported){return {...current,[profile]:imported===null||imported===undefined?bmValidate(current[profile]):bmValidate(imported)}}
