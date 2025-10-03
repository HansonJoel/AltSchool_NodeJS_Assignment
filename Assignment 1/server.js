const http = require("http");
const HOSTNAME = "localhost";
const PORT = 3000;
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "./index.html");

const server = http.createServer(requestHandler);

// i decided to do this assignment using the stream method instead of readFile method to improve performance
function requestHandler(req, res) {
  if (req.url === "/index.html" || req.url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    fs.createReadStream(__dirname + "/index.html").pipe(res);
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    fs.createReadStream(__dirname + "/404.html").pipe(res);
  }
}

//using the readFile method to read the file
// function requestHandler(req, res) {
//   if (req.url === "/index.html" || req.url === "/") {
//     res.writeHead(200, { "content-type": "text/html" });
//     fs.readFile(filePath, "utf8", (err, data) => {
//       if (err) {
//         res.writeHead(500, { "content-type": "text/plain" });
//       } else {
//         res.end(data);
//       }
//     });
//   } else {
//     res.writeHead(404, { "content-type": "text/html" });
//     fs.createReadStream(__dirname + "/404.html").pipe(res);
//   }
// }

server.listen(PORT, HOSTNAME, () => {
  console.log(`Server started successfully at http://${HOSTNAME}:${PORT}/`);
});
