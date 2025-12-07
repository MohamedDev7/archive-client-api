const express = require("express");
const scanersController = require("./../controllers/scanersController");
const router = express.Router();
router
	.route("")
	.get(scanersController.getAllScaners)
	.post(scanersController.scanPage)
	.delete(scanersController.deleteTemp);
router.route("/:pageNum").delete(scanersController.deletePage);

module.exports = router;
