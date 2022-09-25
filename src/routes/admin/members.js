const express = require('express');
const router = express.Router();

const userController = require('../../controllers/user');
const { verifyTokenAdmin } = require('../../helpers/verifyToken');

module.exports = router;

// @ * VALIDATION
router.use('*', verifyTokenAdmin);

// @ GET /admin/members
router.get('/', userController.getAllMember);
