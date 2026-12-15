const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

// handle get request for path /products
router.get('/products', (request, response) => {
   return response.json(products);
});

// handle get request for path /products/:brand
router.get('/products/:brand', blockSpecialBrand, (request, response) => {
   const { brand } = request.params; // Access the brand parameter from the URL

   // Filter products based on the brand parameter
   const filteredProducts = products.filter(product => product.brand === brand);

   response.json(filteredProducts); // Send the filtered products as a JSON response
});

// additional task: handle get request for path /product/:id
router.get('/product/:id', (request, response) => {
   const id = Number(request.params.id); // Access the id parameter from the URL

   // Find the product with the given id
   const product = products.find(product => product.id === id);

   if (!product) {
       return response.status(404).send('Product not found');
   }

   response.json(product); // Send the found product as a JSON response
});

router.get('/productswitherror', (request, response) => {
   let err = new Error("processing error ")
   err.statusCode = 400
   throw err
});

module.exports = router;
