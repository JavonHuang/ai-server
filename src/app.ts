import Koa from 'koa';
import koaBody from 'koa-body';
import cors from 'koa2-cors';
const serve = require('koa-static');
const path = require('path');
import {miniToken} from '@/token/index'
import koaJwt from 'koa-jwt';

import router from '@/controller/index'

const app = new Koa();
app.proxy = true

// 1. CORS 跨域
app.use(cors({
  origin: '*',
}))

// 2. 静态文件服务
app.use(serve(path.join(__dirname, '../public')));

// 3. 请求体解析（必须在 JWT 之前）
app.use(koaBody({
  multipart: true,
  formidable: {
    uploadDir: path.join(__dirname, '../uploads'), // 设置文件上传目录
    keepExtensions: true,    // 保持文件的后缀
    maxFieldsSize: 20 * 1024 * 1024, // 字段的最大限制，2MB
  }
}))

// 4. JWT 权限控制 - 排除不需要验证的路径
app.use(
    koaJwt({
        secret: 'my_app_secret'
    }).unless({
        path: [/^\/userAccount\/login/]
    })
);

// 5. Token 刷新中间件 - 在 token 即将过期时自动刷新
app.use((ctx, next) => {
  if (ctx.header && ctx.header.authorization) {
    const parts = ctx.header.authorization.split(' ');
    if (parts.length === 2) {
      const scheme = parts[0];
      const token = parts[1];

      if (/^Bearer$/i.test(scheme)) {
        try {
          const result = miniToken.verify(token)
          if(result){
            ctx.res.setHeader('Authorization', `Bearer ` + result);
          }
        } catch (error) {
          ctx.status = 401;
          ctx.body = 'Protected resource, use Authorization header to get access\n';
        }
      }
    }
  }

  return next().catch(err => {
    if (err.status === 401) {
      ctx.status = 401;
      ctx.body = 'Protected resource, use Authorization header to get access\n';
    } else {
      throw err;
    }
  });
});

// 6. 全局异常监听
app.use(async (ctx, next) => {
  try {
    await next();

    // 处理 404 Not Found
    if (ctx.status === 404 && !ctx.body) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        message: 'Resource Not Found',
        code: 404
      };
    }
  } catch (err:any) {
    const status = 500;
    ctx.status = status;

    ctx.body = {
      success: false,
      message: err.message || 'Internal Server Error',
      code: status,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    };

    ctx.app.emit('error', err, ctx);
  }
})

// 7. 路由
app.use(router.routes()).use(router.allowedMethods())

app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});