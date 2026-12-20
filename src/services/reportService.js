const {PutCommand,ScanCommand}=require("@aws-sdk/lib-dynamodb");
const {dynamo}=require("../config/aws");
const memory=[];
async function createReport(data){
 const item={reportId:`fg-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,location:data.location,type:data.type,description:data.description||"",createdAt:new Date().toISOString(),status:"UNVERIFIED"};
 if(process.env.DYNAMODB_TABLE&&process.env.AWS_LAMBDA_FUNCTION_NAME)await dynamo.send(new PutCommand({TableName:process.env.DYNAMODB_TABLE,Item:item}));
 else{memory.unshift(item);if(memory.length>100)memory.pop();}
 return item;
}
async function listReports(){
 if(process.env.DYNAMODB_TABLE&&process.env.AWS_LAMBDA_FUNCTION_NAME){const r=await dynamo.send(new ScanCommand({TableName:process.env.DYNAMODB_TABLE,Limit:50}));return(r.Items||[]).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));}
 return memory;
}
module.exports={createReport,listReports};
