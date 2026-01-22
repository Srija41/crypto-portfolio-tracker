const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const ctrl = require("../controllers/asset.controller");

router.get("/", auth, ctrl.getAssets);
router.post("/", auth, ctrl.createAsset);
router.put("/:id", auth, ctrl.updateAsset);
router.delete("/:id", auth, ctrl.deleteAsset);

module.exports = router;
