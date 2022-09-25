const express = require('express');
const router = express.Router();

const { verifyTokenAdmin } = require('../helpers/verifyToken');
const userController = require('../controllers/user');

module.exports = router;

// @ * VALIDATION
router.use('*', verifyTokenAdmin);

// @ GET /user
router.get('/', userController.userInfoAdmin);
