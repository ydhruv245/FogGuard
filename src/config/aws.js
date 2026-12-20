const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");
const region = process.env.AWS_REGION || "ap-south-1";
const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({ region }));
module.exports = { dynamo };
