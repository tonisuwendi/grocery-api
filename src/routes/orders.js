const express = require('express');
const router = express.Router();

const ordersController = require('../controllers/orders');
const { verifyToken } = require('../helpers/verifyToken');

module.exports = router;

// @ * VALIDATION
router.use('*', verifyToken);

// @ GET /orders
router.get('/', ordersController.getOrder);

// @ GET /orders/transaction
router.get('/transaction', ordersController.getTransactionByUser);

// @ GET /orders/transaction
router.get('/transaction/:invoice', ordersController.getTransactionByInvoiceV2);

// @ POST /orders
router.post('/', ordersController.createOrder);
