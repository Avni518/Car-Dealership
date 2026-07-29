const express = require("express");
const router = express.Router();
const {
  getVehicles,
  searchVehicles,
  addVehicle,
  updateVehicle,
  deleteVehicle,
  purchaseVehicle,
  restockVehicle
} = require("../controllers/vehicleController");

const { verifyToken } = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/adminMiddleware");

// All vehicle routes require JWT verification
router.use(verifyToken);

router.get("/", getVehicles);
router.get("/search", searchVehicles);
router.post("/", addVehicle);
router.put("/:id", updateVehicle);

// Admin-only endpoints
router.delete("/:id", requireAdmin, deleteVehicle);
router.post("/:id/restock", requireAdmin, restockVehicle);

// Purchase endpoint
router.post("/:id/purchase", purchaseVehicle);

module.exports = router;