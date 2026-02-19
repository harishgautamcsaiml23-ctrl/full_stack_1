const http = require('http');
const fs = require('fs');
const path = require('path');

// Log file ka path
const logFilePath = path.join(__dirname, 'server.log');

// Server create
const server = http.createServer((req, res) => {

    const route = req.url;
    const method = req.method;
    const dateTime = new Date().toString();

    // Log format
    const log = `Route: ${route} | Method: ${method} | Date-Time: ${dateTime}\n`;

    // Append log file
    fs.appendFile(logFilePath, log, (err) => {
        if (err) {
            console.log("Error writing log");
        }
    });

    // Routing
    if (route === '/' && method === 'GET') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end('Home Page');
    }
    else if (route === '/about' && method === 'GET') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end('About Page');
    }
    else if (route === '/contact' && method === 'GET') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end('Contact Page');
    }
    else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('404 Page Not Found');
    }

});

// Server listen
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});