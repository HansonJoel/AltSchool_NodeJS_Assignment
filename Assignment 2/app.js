const http = require("http");
const HOSTNAME = "localhost";
const PORT = 3000;
const fs = require("fs");
const path = require("path");

// Path to the JSON file that stores book data
const productsDB = path.join(__dirname, "inventory DB", "products.json");

const getAllProducts = require("./routes/GET_all_products");
const getOneProduct = require("./routes/GET_one_product");
const addProduct = require("./routes/POST_product");
const deleteProduct = require("./routes/DELETE_product");
const updateProduct = require("./routes/PATCH_product");

const server = http.createServer(requestHandler);

function requestHandler(req, res) {
  // Home route
  if (req.url === "/" && req.method === "GET") {
    homeRoute(req, res);
  } else if (req.url === "/products/" && req.method === "GET") {
    getAllProducts(req, res); // Return all products
  } else if (req.url.startsWith("/products/") && req.method === "GET") {
    getOneProduct(req, res); // Return one Product
  } else if (req.url === "/products" && req.method === "POST") {
    addProduct(req, res); // post a product
  } else if (req.url === "/products/" && req.method === "DELETE") {
    deleteProduct(req, res); // Delete Product
  } else if (req.url === "/products/" && req.method === "PUT") {
    updateProduct(req, res); // Update Product
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found" }));
  }
}

// Home route
function homeRoute(req, res) {
  const welcomeMessage = {
    message: "Welcome to Products API",
    description: "A simple REST API for managing inventory products",
    endpoints: {
      "GET /": "Home route (this message)",
      "GET /products/": "Get all products",
      "GET /products/:id": "Get a single product by ID",
      "POST /products": "Create a new product",
      "PUT /products/": "Update a product",
      "DELETE /products/": "Delete a product",
    },
    Product_Attributes: {
      Name: "Sneakers",
      Price: 19.99,
      Size: "M",
      id: 1,
    },
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(welcomeMessage, null, 2));
}

server.listen(PORT, HOSTNAME, () => {
  console.log(`Server started successfully at http://${HOSTNAME}:${PORT}/`);
});
