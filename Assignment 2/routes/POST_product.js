const fs = require("fs");
const path = require("path");

// Path to the products database
const productsDB = path.join(__dirname, "..", "inventory DB", "products.json");

function addProduct(req, res) {
  const body = [];
  req.on("data", (chunk) => {
    body.push(chunk);
  });

  req.on("end", () => {
    const parseProduct = Buffer.concat(body).toString();
    const newProduct = JSON.parse(parseProduct);

    fs.readFile(productsDB, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Internal Server Error" }));
      } else {
        let currentProducts = [];
        if (data) {
          currentProducts = JSON.parse(data);
        }

        // 🔑 Auto-generate ID
        const newId =
          currentProducts.length > 0
            ? currentProducts[currentProducts.length - 1].id + 1
            : 1;

        const productWithId = { id: newId, ...newProduct };

        const allProducts = [...currentProducts, productWithId];

        fs.writeFile(
          productsDB,
          JSON.stringify(allProducts, null, 2),
          (err) => {
            if (err) {
              res.writeHead(500, { "Content-Type": "application/json" });
              res.end(
                JSON.stringify({
                  error: "Internal Server Error. Cannot write to Server",
                })
              );
            } else {
              res.writeHead(201, { "Content-Type": "application/json" });
              res.end(JSON.stringify(productWithId));
            }
          }
        );
      }
    });
  });
}

module.exports = addProduct;
