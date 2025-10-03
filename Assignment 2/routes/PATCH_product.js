const fs = require("fs");
const path = require("path");

// Path to the products database
const productsDB = path.join(__dirname, "..", "inventory DB", "products.json");

function updateProduct(req, res) {
  const body = [];
  req.on("data", (chunk) => {
    body.push(chunk);
  });

  req.on("end", () => {
    const parsedData = Buffer.concat(body).toString();
    const updatedFields = JSON.parse(parsedData);

    // Check if ID is provided
    if (!updatedFields.id) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Product ID is required" }));
      return;
    }

    const productId = updatedFields.id;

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

      // Remove id from updatedFields to avoid modifying it
      const { id, ...fieldsToUpdate } = updatedFields;

      // Update the product with new fields
      currentProducts[productIndex] = {
        ...currentProducts[productIndex],
        ...fieldsToUpdate,
      };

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
            res.end(JSON.stringify(currentProducts[productIndex]));
          }
        }
      );
    });
  });
}

module.exports = updateProduct;
