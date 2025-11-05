const http = require('http');
const fs = require('fs');

const hostname = '127.0.0.1';
const port = 3001; // Dùng cổng khác để không xung đột với index.js

const server = http.createServer((req, res) => {
    if (req.url === '/file' && req.method === 'GET') {
        try {
            const data = fs.readFileSync('sample.txt', 'utf8');
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/plain');
            res.end(data);
        } catch (err) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            res.end('File not found\n');
        }
    } else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Not Found\n');
    }
});

server.listen(port, hostname, () => {
    console.log(`File server running at http://${hostname}:${port}/`);
});