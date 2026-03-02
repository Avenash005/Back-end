const http = require("http");

const server = http.createServer((req, res) => {


  console.log("URL:", req.url);
  console.log("Method:", req.method);

  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Welcome to Home Page");
  } 
  else if (req.url === "/about" && req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("This is About Page");
  } 
  else {
    res.statusCode = 404;
    res.end("Page Not Found");
  }

});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});