const http = require('http');
const httpProxy = require('http-proxy');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5011;
const DIST_DIR = path.join(__dirname, 'dist');
const BACKEND_URL = 'http://localhost:5010';

// Create proxy for API calls
const proxy = httpProxy.createProxyServer({
  target: BACKEND_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api': '/api'
  }
});

proxy.on('error', (err, req, res) => {
  res.writeHead(502, { 'Content-Type': 'text/plain' });
  res.end('Bad Gateway: Cannot reach backend server on port 5010');
});

const server = http.createServer((req, res) => {
  // Proxy API requests to backend
  if (req.url.startsWith('/api')) {
    proxy.web(req, res);
    return;
  }

  let filePath = path.join(DIST_DIR, req.url);

  // Default to index.html for SPA routing
  if (req.url === '/' || req.url.startsWith('/?')) {
    filePath = path.join(DIST_DIR, 'index.html');
  } else if (!path.extname(filePath)) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      // Return index.html for SPA routing
      fs.readFile(path.join(DIST_DIR, 'index.html'), (err2, content2) => {
        if (err2) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('404 Not Found', 'utf-8');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content2, 'utf-8');
      });
    } else {
      const ext = path.extname(filePath).toLowerCase();
      let contentType = 'text/html';
      if (ext === '.js') contentType = 'application/javascript';
      else if (ext === '.css') contentType = 'text/css';
      else if (ext === '.json') contentType = 'application/json';
      else if (ext === '.svg') contentType = 'image/svg+xml';
      else if (ext === '.png') contentType = 'image/png';
      else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
      else if (ext === '.gif') contentType = 'image/gif';
      else if (ext === '.ico') contentType = 'image/x-icon';
      else if (ext === '.woff') contentType = 'font/woff';
      else if (ext === '.woff2') contentType = 'font/woff2';

      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`Frontend running on http://localhost:${PORT}`);
});
