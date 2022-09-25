const express = require('express');
const router = express.Router();

const { verifyToken } = require('../helpers/verifyToken');
const userController = require('../controllers/user');

module.exports = router;

// @ * VALIDATION
router.use('*', verifyToken);

// @ GET /members
router.get('/', userController.userInfoMembers);

// @ PUT /members
router.put('/', userController.updateProfileMember);
