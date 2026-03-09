const express = require('express');
const { createUser, getAllUsers, getSingleUser, updatedUser, removeUser } = require('../controller/userController');
const router = express.Router();

router.post('/', createUser)
router.get('/', getAllUsers)
router.get('/:id', getSingleUser)
router.put('/:id', updatedUser)
router.delete('/:id', removeUser)

module.exports = router;