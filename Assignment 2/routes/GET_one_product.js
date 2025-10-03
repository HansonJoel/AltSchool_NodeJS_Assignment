const http = require("http");
const fs = require("fs");
const path = require("path");

// Path to the products database
const productsDB = path.join(__dirname, "..", "inventory DB", "products.json");
function getOneProduct(req, res) {
  const id = parseInt(req.url.split("/")[2]); // convert to number

  fs.readFile(productsDB, "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    } else {
      const products = JSON.parse(data);
      const product = products.find((p) => p.id === id);

      if (product) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(product));
      } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Product not found" }));
      }
    }
  });
}

module.exports = getOneProduct;
