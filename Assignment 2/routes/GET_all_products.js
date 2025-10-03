const http = require("http");
const fs = require("fs");
const path = require("path");

// Path to the products database
const productsDB = path.join(__dirname, "..", "inventory DB", "products.json");

// Return all products
function getAllProducts(req, res) {
  fs.readFile(productsDB, "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    }
  });
}

module.exports = getAllProducts;
