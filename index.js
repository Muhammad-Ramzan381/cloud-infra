const http = require('http');
const port = process.env.PORT || 8080;

const version = process.env.APP_VERSION || '1.0.0';

http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'application/json'});
  res.end(JSON.stringify({
    service: 'Ramzan Systems Lab',
    status: 'live',
    version: version,
    deployed: 'via GitHub Actions',
    timestamp: new Date().toISOString()
  }));
}).listen(port, () => {
  console.log(`Server running on port ${port}`);
});
