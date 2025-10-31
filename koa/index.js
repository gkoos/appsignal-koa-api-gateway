const Koa = require('koa');
const Router = require('koa-router');

const app = new Koa();
const router = new Router();

// Example middleware placeholder
app.use(async (ctx, next) => {
  // Logging, validation, etc. will be added here
  await next();
});

// Example route placeholder
router.get('/', async (ctx) => {
  ctx.body = { message: 'Koa API Gateway is running.' };
});

app.use(router.routes());
app.use(router.allowedMethods());

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
