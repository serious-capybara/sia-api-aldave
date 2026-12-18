const router = require("express").Router();
const itemController = require("../controllers/itemController");

router.get("/", itemController.getAllItems);
router.get("/:id", itemController.getItemById);

module.exports = router;