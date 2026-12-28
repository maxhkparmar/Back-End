const http = require("http");

const server = http.createServer((req, res) => {

  res.end("Hello jiii!");
});

server.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});