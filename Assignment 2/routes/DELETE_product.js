const fs = require("fs");
const path = require("path");

// Path to the products database
const productsDB = path.join(__dirname, "..", "inventory DB", "products.json");

function deleteProduct(req, res) {
  const body = [];
  req.on("data", (chunk) => {
    body.push(chunk);
  });
  req.on("end", () => {
    const parseProduct = Buffer.concat(body).toString();
    const productToDelete = JSON.parse(parseProduct);

    const productId = productToDelete.id;

    // Read current products
    fs.readFile(productsDB, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Internal Server Error" }));
        return;
      }

      let currentProducts = [];
      if (data) {
        currentProducts = JSON.parse(data);
      }

      // Find product by ID
      const productIndex = currentProducts.findIndex(
        (product) => product.id === productId
      );

      if (productIndex === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Product not found" }));
        return;
      }

      // Remove Product
      currentProducts.splice(productIndex, 1);

      // Write updated products back to file
      fs.writeFile(
        productsDB,
        JSON.stringify(currentProducts, null, 2),
        (err) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({
                error: "Internal Server Error. Cannot write to Server",
              })
            );
          } else {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({ message: "Product deleted successfully" })
            );
          }
        }
      );
    });
  });
}

module.exports = deleteProduct;
