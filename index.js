import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';

// MIME 类型映射
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

/**
 * 阿里云函数计算 HTTP 触发器处理函数
 * 用于托管静态网站（Vite 构建产物）
 */
export const handler = async (req, res, context) => {
  try {
    // 获取请求路径，移除查询参数
    let requestPath = req.path || req.url || '/';
    requestPath = requestPath.split('?')[0];

    // 标准化路径
    if (requestPath === '' || requestPath === '/') {
      requestPath = '/index.html';
    }

    // 构建文件完整路径
    const distPath = join(process.cwd(), 'dist');
    let filePath = join(distPath, requestPath);

    console.log(`Request: ${requestPath} -> ${filePath}`);

    // 如果文件不存在，尝试几种策略
    if (!existsSync(filePath)) {
      // 1. 如果是目录请求，尝试 index.html
      const indexPath = join(filePath, 'index.html');
      if (existsSync(indexPath)) {
        filePath = indexPath;
      }
      // 2. 对于 SPA，所有未匹配的路由返回 index.html
      else {
        filePath = join(distPath, 'index.html');
        if (!existsSync(filePath)) {
          return {
            statusCode: 404,
            headers: {
              'content-type': 'text/html; charset=utf-8'
            },
            body: '<h1>404 Not Found</h1><p>The requested resource was not found.</p>'
          };
        }
      }
    }

    // 读取文件内容
    const content = readFileSync(filePath);

    // 获取文件扩展名并确定 MIME 类型
    const ext = extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // 返回响应
    return {
      statusCode: 200,
      headers: {
        'content-type': contentType,
        'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000',
        'x-fc-status': 'success'
      },
      isBase64Encoded: !contentType.includes('text') && !contentType.includes('json') && !contentType.includes('javascript'),
      body: !contentType.includes('text') && !contentType.includes('json') && !contentType.includes('javascript')
        ? content.toString('base64')
        : content.toString('utf-8')
    };

  } catch (error) {
    console.error('Error handling request:', error);
    return {
      statusCode: 500,
      headers: {
        'content-type': 'text/html; charset=utf-8'
      },
      body: `<h1>500 Internal Server Error</h1><p>${error.message}</p>`
    };
  }
};
