1. npm install @appsignal/nodejs koa koa-router

2. Create the appsignal.cjs file and add the following contents:
```js
const { Appsignal } = require("@appsignal/nodejs");

new Appsignal({
  active: true,
  name: "koa-api",
});
```

Tip: Using a separate .cjs file is the recommended way to configure AppSignal. That way we ensure that it is painlessly loaded before your application starts regardless of the way your app server is started.

