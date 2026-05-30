const router = require("express").Router();
const controller = require("../controllers/reservation.controller");
const auth = require("../middleware/auth");
router.post("/", auth, controller.reserve);
router.get("/", auth, controller.getReservations);
router.get("/:id", auth, controller.getReservationById);
router.post("/checkout", auth, controller.checkout);

module.exports = router;