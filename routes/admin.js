var express = require('express');
var router = express.Router();
var adminController = require('../controller/admin')
/* GET home page. */
router.post('/signup',adminController.adminSignin);


router.post('/login',adminController.adminLogin);

console.log("http://localhost:3000");


module.exports = router;
