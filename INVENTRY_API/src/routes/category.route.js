const express = require('express');
const router = express.Router();
const categoryController = require("../controller/category.controller");
route.post("/",categoryController.fetchAll);
route.post("/",categoryController.create);
route.put("/:id",categoryController.update);
route.delete("/:id",categoryController.delete);
route.get("/:id",categoryController.findOne);
module.exports = router;