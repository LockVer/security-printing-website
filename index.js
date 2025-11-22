import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';

// MIME 类型映射
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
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
  '.xml': 'application/xml; charset=utf-8',
  '.webp': 'image/webp'
};

/**
 * 判断是否为二进制文件
 */
function isBinary(contentType) {
  return contentType.startsWith('image/') ||
         contentType.startsWith('font/') ||
         contentType === 'application/vnd.ms-fontobject' ||
         contentType === 'application/octet-stream';
}

/**
 * 阿里云函数计算 FC 3.0 HTTP 触发器处理函数
 * 用于托管静态网站（Vite 构建产物）
 */
export const handler = async (event, context) => {
  try {
    // FC 3.0 的 event 是 Buffer，需要先转换成 JSON
    let eventObj = event;
    if (Buffer.isBuffer(event)) {
      const eventStr = event.toString('utf-8');
      eventObj = JSON.parse(eventStr);
      console.log('=== Parsed Event ===');
      console.log('rawPath:', eventObj.rawPath);
      console.log('method:', eventObj.requestContext?.http?.method);
    }

    // 获取请求路径
    let requestPath = eventObj.rawPath || eventObj.path || eventObj.requestContext?.http?.path || '/';

    // 移除查询参数
    requestPath = requestPath.split('?')[0];

    console.log('Parsed path:', requestPath);

    // 标准化路径
    if (requestPath === '' || requestPath === '/') {
      requestPath = '/index.html';
    }

    // 移除开头的 / 以避免 path.join 将其视为绝对路径
    if (requestPath.startsWith('/')) {
      requestPath = requestPath.substring(1);
    }

    // 构建文件完整路径
    const distPath = join(process.cwd(), 'dist');
    let filePath = join(distPath, requestPath);

    console.log('Looking for file:', filePath);
    console.log('File exists:', existsSync(filePath));

    // 如果文件不存在，尝试几种策略
    if (!existsSync(filePath)) {
      // 1. 如果是目录请求，尝试 index.html
      const indexPath = join(filePath, 'index.html');
      if (existsSync(indexPath)) {
        filePath = indexPath;
        console.log('Using index.html from directory');
      }
      // 2. 对于 SPA，所有未匹配的路由返回 index.html
      else {
        filePath = join(distPath, 'index.html');
        if (!existsSync(filePath)) {
          console.error('index.html not found in dist folder');
          return {
            statusCode: 404,
            headers: {
              'content-type': 'text/html; charset=utf-8'
            },
            body: '<h1>404 Not Found</h1><p>The requested resource was not found.</p>'
          };
        }
        console.log('Fallback to index.html for SPA routing');
      }
    }

    // 读取文件内容
    const content = readFileSync(filePath);
    console.log('File size:', content.length, 'bytes');

    // 获取文件扩展名并确定 MIME 类型
    const ext = extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    console.log('Content-Type:', contentType);
    console.log('Is binary:', isBinary(contentType));

    // 返回响应
    const isBinaryFile = isBinary(contentType);
    return {
      statusCode: 200,
      headers: {
        'content-type': contentType,
        'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000'
      },
      isBase64Encoded: isBinaryFile,
      body: isBinaryFile ? content.toString('base64') : content.toString('utf-8')
    };

  } catch (error) {
    console.error('=== Error ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);

    return {
      statusCode: 500,
      headers: {
        'content-type': 'text/html; charset=utf-8'
      },
      body: `<h1>500 Internal Server Error</h1><pre>${error.message}\n\n${error.stack}</pre>`
    };
  }
};
