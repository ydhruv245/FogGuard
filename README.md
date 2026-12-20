# FogGuard full-stack submission

## Run locally
Requirements: Node.js 18+ and npm.
1. Extract ZIP and open terminal in `FogGuard_FullStack`.
2. Copy `.env.example` to `.env` (Windows PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`).
3. Run `npm install`
4. Run `npm start`
5. Open `http://localhost:3000`

Set `USE_DEMO_DATA=true` in `.env` for predictable demo weather. The site works without Google/AWS/Gemini keys using fallback data and a map placeholder.

## APIs
GET `/api/health`
GET `/api/weather?city=Meerut`
POST `/api/routes/compare` body: `{"origin":"Meerut, Uttar Pradesh","destination":"Delhi, India"}`
POST `/api/assistant` body: `{"question":"What precautions in fog?","context":{"visibility":450}}`
GET `/api/reports`
POST `/api/reports` body: `{"location":"Delhi Road, Meerut","type":"Dense fog","description":"Low visibility"}`

## Google Maps
Enable Maps JavaScript API and Routes API in Google Cloud. Configure billing as required. Create a browser key restricted by HTTP referrer and a separate server key restricted to Routes API. Set `GOOGLE_MAPS_BROWSER_KEY` and `GOOGLE_MAPS_SERVER_KEY` in `.env`. Do not expose the server key or commit `.env`. Restart the server. Without browser key, the styled map placeholder remains. Google Routes API does not return fog density; real risk scoring requires separate weather and verified report data per route segment.

## AWS
The app includes a Lambda handler at `src/lambda.handler` using `serverless-http`. Deploy with Node.js 20 runtime and API Gateway HTTP API proxy integration. Set Lambda handler to `src/lambda.handler`. Create DynamoDB table `FogGuardRoadReports` with partition key `reportId` (String), set `DYNAMODB_TABLE` and `AWS_REGION`, and grant Lambda role least-privilege `dynamodb:PutItem` and `dynamodb:Scan` permissions. Local development uses in-memory report storage; Lambda uses DynamoDB when configured. Configure S3 separately if adding report-image uploads; uploads are not enabled in this build.

## Optional Gemini
Set `GEMINI_API_KEY` to enable Gemini. If absent or unavailable, built-in assistant responds with safety guidance.

## Accuracy
Open-Meteo visibility is a weather/model-grid value, not a measurement on every road. Google Maps provides routes/distance/duration, not fog density. Actual route fog scores are intentionally marked NOT ASSESSED when only Google route data is available. Demo route scores are mock values. Visibility cutoffs in `riskEngine.js` are prototype thresholds, not official universal safety standards. Treat all output as decision support, not a guarantee of safety.
