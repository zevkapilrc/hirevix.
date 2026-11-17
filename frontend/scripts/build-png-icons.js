const http = require('http');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');
const appDir = path.join(__dirname, '../app');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url === '/save' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { png512, png192, png32 } = JSON.parse(body);

        const b512 = Buffer.from(png512.replace(/^data:image\/png;base64,/, ''), 'base64');
        const b192 = Buffer.from(png192.replace(/^data:image\/png;base64,/, ''), 'base64');
        const b32 = Buffer.from(png32.replace(/^data:image\/png;base64,/, ''), 'base64');

        // Write high-res 512x512 logo.png
        fs.writeFileSync(path.join(publicDir, 'logo.png'), b512);
        fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), b512);
        console.log('✓ Saved public/logo.png & public/apple-touch-icon.png (512x512)');

        // Write 192x192 icon
        fs.writeFileSync(path.join(publicDir, 'icon-192x192.png'), b192);
        console.log('✓ Saved public/icon-192x192.png');

        // Write 32x32 crisp favicon
        fs.writeFileSync(path.join(publicDir, 'icon.png'), b32);
        fs.writeFileSync(path.join(publicDir, 'favicon.ico'), b32);
        fs.writeFileSync(path.join(appDir, 'icon.png'), b32);
        console.log('✓ Saved public/icon.png, public/favicon.ico & app/icon.png (32x32)');

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'All favicon PNGs generated successfully' }));

        setTimeout(() => {
          console.log('Build server shutting down.');
          server.close();
          process.exit(0);
        }, 500);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(3456, () => {
  console.log('Icon rasterizer server listening on port 3456');
});
