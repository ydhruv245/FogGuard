const {assessVisibility}=require("./riskEngine");
async function askAssistant(question,context={}){
 const q=String(question||"").trim();if(!q)throw Error("Please enter a question.");
 const key=process.env.GEMINI_API_KEY;
 if(key){
  try{
   const prompt=`You are FogGuard, a cautious winter travel safety assistant. Give concise practical advice. Never guarantee a road is safe. State when data is incomplete. Context: ${JSON.stringify(context)}. Question: ${q}`;
   const url=`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`;
   const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
   if(r.ok){const d=await r.json(),a=d.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\\n");if(a)return{answer:a,mode:"Gemini AI"};}
  }catch(e){}
 }
 const v=Number(context.visibility),risk=assessVisibility(v);let answer;
 if(/precaution|drive|driving|fog/i.test(q))answer="In fog, reduce speed, use low-beam headlights, increase following distance, avoid overtaking and sudden braking, and use road markings as a guide. If visibility becomes too poor, stop only at a safe designated location. Follow official advisories.";
 else if(/safe|travel|should i|journey/i.test(q))answer=Number.isFinite(v)?`The supplied visibility is ${v} metres; FogGuard's prototype estimate is ${risk.level}. This is not a guarantee of safety. Check official weather and traffic advisories and consider delaying non-essential travel when visibility is poor.`:"Current visibility data is unavailable. Check official weather and road advisories before travelling.";
 else answer=`Current supplied risk: ${risk.level}. ${risk.message} Verify conditions with official sources.`;
 return{answer,mode:"Built-in demo assistant"};
}
module.exports={askAssistant};
