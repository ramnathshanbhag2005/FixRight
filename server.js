
const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  res.end(
    JSON.stringify({
      message: "FixRight API is running!",
      status: "success",
      version: "1.0.0"
    })
  );
});

server.listen(PORT, () => {
  console.log(`FixRight server running at http://localhost:${PORT}`);
});
