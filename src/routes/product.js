const express = require('express');
const router = express.Router();

const productController = require('../controllers/products');
const { verifyToken } = require('../helpers/verifyToken');

module.exports = router;

// @ GET /products/featured
router.get('/featured', productController.getFeatured);

// @ GET /products/promo
router.get('/promo', productController.getPromo);

// @ GET /products/katalog
router.get('/katalog', productController.getAllKatalog);

// @ GET /products/detail/:id
router.get('/detail/:id', productController.detailProduct);

// @ * VALIDATION
router.use('*', verifyToken);

// @ GET /products/cart
router.get('/cart', productController.getCartUser);

// @ POST /products/activate
router.post('/activate', productController.activateProduct);
