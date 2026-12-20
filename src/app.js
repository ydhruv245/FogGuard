const express=require("express"),cors=require("cors"),path=require("path"),api=require("./routes/api");
const app=express();app.use(cors());app.use(express.json({limit:"1mb"}));app.use(express.static(path.join(__dirname,"..","public")));
app.get("/api/config",(_q,s)=>s.json({googleMapsBrowserKey:process.env.GOOGLE_MAPS_BROWSER_KEY||""}));
app.use("/api",api);
app.use((err,_q,s,_n)=>{console.error(err);s.status(500).json({error:err.message||"Internal server error"});});
module.exports=app;
