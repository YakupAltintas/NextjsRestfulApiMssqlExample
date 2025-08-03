const express = require('express');
const { getUsers, updateUser, deleteUser, getDetailUser } = require('../controllers/post.js');

const router = express.Router();

router.get('/getAllUsers', getUsers);
router.get('/getDetail/:id', getDetailUser);
router.put('/updateUser/:id', updateUser);
router.delete('/deleteUser/:id', deleteUser);

module.exports = router;