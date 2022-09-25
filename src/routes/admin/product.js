const express = require('express');
const router = express.Router();

const { verifyTokenAdmin } = require('../../helpers/verifyToken');
const productController = require('../../controllers/admin/product');

module.exports = router;

// @ * VALIDATION
router.use('*', verifyTokenAdmin);

// @ GET /admin/products
router.get('/', productController.getAllProducts);

// @ GET /admin/products/katalog
router.get('/katalog', productController.getAllKatalog);

// @ GET /admin/products/:id
router.get('/:id', productController.getProductById);

// @ POST /admin/products
router.post('/', productController.insertProduct);

// @ POST /admin/products/katalog
router.post('/katalog', productController.insertKatalog);

// @ PUT /admin/products/featured/:id
router.put('/featured/:id', productController.updateFeatured);

// @ DELETE /admin/products/katalog/:id
router.delete('/katalog/:id', productController.deleteKatalogById);

// @ DELETE /admin/products/:id
router.delete('/:id', productController.deleteProductById);
