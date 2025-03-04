var express = require('express');
var router = express.Router();
let contactController= require('../controller/contact')


/* GET users listing. */
router.post('/create',contactController.contactCreate);
router.get("/:id",contactController.contactFindSingle);
router.get("/",contactController.contactFetchAllandsearch)
router.get("/s?",contactController.contactFetchAllandsearch)
router.delete("/:id",contactController.contactDelete);
router.patch("/:id",contactController.contactUpdate)
router.put("/:id",contactController.contactUpdate)


module.exports = router;