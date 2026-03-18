const http = require('http');
const { URL } = require('url');
const { router } = require('./routes');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const baseURL = `http://${req.headers.host}`;
  const parsedUrl = new URL(req.url, baseURL);

  req.pathname = parsedUrl.pathname;
  req.query = Object.fromEntries(parsedUrl.searchParams.entries());

  const method = req.method;

  req.on('aborted', () => {
  });

  router(req, res);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});