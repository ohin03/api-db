const express = require('express');
const { getAllUsers, getOneUsers, createUser, deleteUsers, updateUsers } = require('../controllers/user.controller');
const router = express.Router();

// List all users
router.get('/', getAllUsers );
// list one user
router.get('/:id', getOneUsers );
// create user
router.post('/', createUser );
// delete user
router.delete('/:id', deleteUsers);
// update single user
router.patch('/:id', updateUsers );

module.exports = router;