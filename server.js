import http from "node:http";
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end("<!doctype html><title>Pull Bakery</title><h1>Pull Bakery</h1><p>Fresh bread every morning. Open 7 to 18.</p>");
}).listen(port, "0.0.0.0", () => console.log("listening on " + port));
