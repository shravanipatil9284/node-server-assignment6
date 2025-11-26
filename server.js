const http = require("http");
const fs = require("fs");
const path = require("path");

// Function to serve files
function serveFile(res, filePath, contentType = "text/html", statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("500 - Internal Server Error");
    } else {
      res.writeHead(statusCode, { "Content-Type": contentType });
      res.end(data);
    }
  });
}

// Create server
const server = http.createServer((req, res) => {
  console.log(`Request URL: ${req.url}`);

  // Serve CSS
  if (req.url === "/styles/style.css") {
    serveFile(res, path.join(__dirname, "styles", "style.css"), "text/css");
  }
  // Routes for HTML pages
  else if (req.url === "/home" || req.url === "/") {
    serveFile(res, path.join(__dirname, "pages", "home.html"));
  } else if (req.url === "/about") {
    serveFile(res, path.join(__dirname, "pages", "about.html"));
  } else if (req.url === "/contact") {
    serveFile(res, path.join(__dirname, "pages", "contact.html"));
  } else {
    // 404 Not Found
    serveFile(res, path.join(__dirname, "pages", "404.html"), "text/html", 404);
  }
});

// Listen on port 3000
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
