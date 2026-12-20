const DEMO={
meerut:{city:"Meerut",latitude:28.9845,longitude:77.7064,temperature:9,humidity:85,visibility:450,windSpeed:8,condition:"Fog",source:"Demo data",observedAt:new Date().toISOString()},
delhi:{city:"Delhi",latitude:28.6139,longitude:77.209,temperature:11,humidity:78,visibility:700,windSpeed:10,condition:"Fog",source:"Demo data",observedAt:new Date().toISOString()},
ghaziabad:{city:"Ghaziabad",latitude:28.6692,longitude:77.4538,temperature:10,humidity:82,visibility:550,windSpeed:7,condition:"Fog",source:"Demo data",observedAt:new Date().toISOString()},
noida:{city:"Noida",latitude:28.5355,longitude:77.391,temperature:11,humidity:75,visibility:800,windSpeed:9,condition:"Haze",source:"Demo data",observedAt:new Date().toISOString()},
agra:{city:"Agra",latitude:27.1767,longitude:78.0081,temperature:12,humidity:65,visibility:1200,windSpeed:11,condition:"Clear",source:"Demo data",observedAt:new Date().toISOString()}
};
async function getWeather(city="Meerut"){
 const name=String(city).trim();
 if(process.env.USE_DEMO_DATA==="true"){const d=DEMO[name.toLowerCase()];if(!d)throw Error("Demo city not found. Try Meerut, Delhi, Ghaziabad, Noida or Agra.");return d;}
 try{
  const gr=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`);
  if(!gr.ok)throw Error("Weather geocoding service unavailable");
  const geo=await gr.json();if(!geo.results?.length)throw Error(`City "${name}" was not found`);
  const p=geo.results[0],qs=new URLSearchParams({latitude:p.latitude,longitude:p.longitude,current:"temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,visibility",timezone:"auto"});
  const wr=await fetch(`https://api.open-meteo.com/v1/forecast?${qs}`);if(!wr.ok)throw Error("Weather provider returned an error");
  const wx=await wr.json(),c=wx.current||{};
  return {city:p.name,country:p.country||"",latitude:p.latitude,longitude:p.longitude,temperature:c.temperature_2m??null,feelsLike:c.apparent_temperature??null,humidity:c.relative_humidity_2m??null,visibility:Number.isFinite(c.visibility)?Math.round(c.visibility):null,windSpeed:c.wind_speed_10m??null,condition:label(c.weather_code),source:"Open-Meteo current conditions",observedAt:c.time||new Date().toISOString()};
 }catch(err){const d=DEMO[name.toLowerCase()];if(d)return {...d,source:"Demo fallback (provider unavailable)",warning:err.message};throw err;}
}
function label(c){if([45,48].includes(c))return"Fog";if([51,53,55,56,57].includes(c))return"Drizzle";if([61,63,65,80,81,82].includes(c))return"Rain";if([1,2,3].includes(c))return"Cloudy";if(c===0)return"Clear";return"Unknown";}
module.exports={getWeather};
