
const http = require('http');
const os = require('os');
const path = require('path');
const fs = require('fs');


const server = http.createServer((req, res) => {
  
  const systemInfo = {
    hostname: os.hostname(),
    platform: os.platform(),
    freeMemory: os.freemem(),
    totalMemory: os.totalmem()
  };


  const filePath = path.join(__dirname, 'sample.txt');

  if (req.url === '/write') {
    fs.writeFileSync(filePath, 'Hello, this is a sample file!');
    res.end('File written successfully.');
  } else if (req.url === '/read') {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      res.end(`File contents: ${data}`);
    } else {
      res.end('File not found.');
    }
  } else if (req.url === '/system') {
    res.end(`System Info: ${JSON.stringify(systemInfo, null, 2)}`);
  } else {
    res.end('Welcome! Try /write, /read, or /system');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
