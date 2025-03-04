var express = require('express');
var router = express.Router();
let favController= require('../controller/fav')


router.post('/create',favController.favCreate);
router.get("/:id",favController.favFindSingle);
router.get("/",favController.favFetchAllandsearch)

// router.get("/q",favController.favFetchAllandsearch)

router.delete("/:id",favController.favDelete);

// router.patch("/:id",favController.favUpdate)
// router.put("/:id",favController.favUpdate)


module.exports = router;