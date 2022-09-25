const express = require('express');
const router = express.Router();

const ordersController = require('../../controllers/orders');
const { verifyTokenAdmin } = require('../../helpers/verifyToken');

module.exports = router;

// @ * VALIDATION
router.use('*', verifyTokenAdmin);

// @ GET /orders
router.get('/', ordersController.getOrderByInvoice);

// @ GET /orders/transaction
router.get('/transaction', ordersController.getTransactionByInvoice);

// @ GET /orders/transaction/all
router.get('/transaction/all', ordersController.getAllTransaction);

// @ POST /orders/transaction
router.post('/transaction', ordersController.createTransaction);
