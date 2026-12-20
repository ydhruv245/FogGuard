async function compareRoutes(origin,destination){
 const key=process.env.GOOGLE_MAPS_SERVER_KEY;
 if(!key||key.includes("YOUR_")||process.env.USE_DEMO_DATA==="true")return demoRoutes();
 const body={origin:{address:origin},destination:{address:destination},travelMode:"DRIVE",routingPreference:"TRAFFIC_AWARE",computeAlternativeRoutes:true,languageCode:"en",units:"METRIC"};
 const r=await fetch("https://routes.googleapis.com/directions/v2:computeRoutes",{method:"POST",headers:{"Content-Type":"application/json","X-Goog-Api-Key":key,"X-Goog-FieldMask":"routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline"},body:JSON.stringify(body)});
 if(!r.ok)throw Error(`Google Routes API error (${r.status}): ${(await r.text()).slice(0,200)}`);
 const data=await r.json();
 return(data.routes||[]).map((x,i)=>({id:`route-${i+1}`,name:i?"Alternative route":"Google recommended",distanceKm:Math.round((x.distanceMeters||0)/100)/10,duration:x.duration||"Unavailable",encodedPolyline:x.polyline?.encodedPolyline||"",riskScore:null,riskLevel:"NOT ASSESSED",source:"Google Routes API"}));
}
function demoRoutes(){return[
{id:"demo-a",name:"Route A · Shortest",distanceKm:30,duration:"45 min",riskScore:78,riskLevel:"HIGH",coordinates:[{lat:28.9845,lng:77.7064},{lat:28.99,lng:77.76},{lat:29.02,lng:77.84},{lat:29.05,lng:77.91}]},
{id:"demo-b",name:"Route B · Alternative",distanceKm:34,duration:"50 min",riskScore:32,riskLevel:"LOWER ESTIMATE",coordinates:[{lat:28.9845,lng:77.7064},{lat:28.95,lng:77.74},{lat:28.92,lng:77.8},{lat:28.9,lng:77.87}]},
{id:"demo-c",name:"Route C · Longer",distanceKm:38,duration:"55 min",riskScore:49,riskLevel:"MODERATE",coordinates:[{lat:28.9845,lng:77.7064},{lat:29.04,lng:77.73},{lat:29.09,lng:77.78},{lat:29.12,lng:77.85}]}
];}
module.exports={compareRoutes,demoRoutes};
