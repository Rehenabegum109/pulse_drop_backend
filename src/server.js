const express = require("express");
const cors = require("cors");
require("dotenv").config();
const userRoutes = require("./routes/user.routes");
const productRoutes = require("./routes/product.routes");
const reservationRoutes = require("./routes/reservation.route");
require("./jobs/expire.reservation.job");
const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://pulsedrop.pxxl.click"
    ],
    credentials: true,
  })
);
app.use(express.json());


app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/reservations", reservationRoutes);
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const PORT = process.env.PORT ;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
module.exports = app;