const router = require("express").Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RepairShopERP API Working",
    timestamp: new Date(),
  });
});

module.exports = router;
