const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200);
    res.end('Hello');
});
server.listen(3003, '127.0.0.1', () => {
    console.log('HTTP Server running on 3003');
});
