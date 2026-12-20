function assessVisibility(v){
 if(!Number.isFinite(Number(v)))return{level:"UNKNOWN",score:null,color:"#91a5bd",message:"Visibility data is unavailable. Check official advisories."};
 v=Number(v);
 if(v>1000)return{level:"LOW",score:18,color:"#35c98a",message:"Visibility is relatively better. Continue monitoring conditions."};
 if(v>500)return{level:"MODERATE",score:43,color:"#f4c451",message:"Visibility may be reduced. Allow extra travel time."};
 if(v>200)return{level:"HIGH",score:68,color:"#ff9855",message:"Visibility is reduced. Consider delaying non-essential travel."};
 return{level:"SEVERE",score:91,color:"#ff5f68",message:"Very poor visibility indicated. Avoid non-essential travel and follow official advisories."};
}
module.exports={assessVisibility};
