var express = require('express');
var router = express.Router();
let userController= require('../controller/user')


/* GET users listing. */
router.post('/signup',userController.userSignup);
router.post('/login',userController.userLogin);
router.get("/",userController.userAlldataFetchandSearch)
router.get("/:id",userController.userFindSingleData)
router.delete("/:id",userController.userDelete);
router.patch("/:id",userController.userUpdate);
router.put("/:id",userController.userUpdate);

module.exports = router;