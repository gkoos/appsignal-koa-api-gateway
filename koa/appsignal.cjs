const { Appsignal } = require("@appsignal/nodejs");
require('dotenv').config();

new Appsignal({
  active: true,
  name: "koa-api-gateway",
  pushApiKey: process.env.APPSIGNAL_PUSH_API_KEY,
});