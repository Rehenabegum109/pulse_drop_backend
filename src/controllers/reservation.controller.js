// const prisma = require("../../prisma/prisma");

// // RESERVE
// exports.reserve = async (req, res) => {
//   try {
//     const userId = req.user.userId;
//     const { productId } = req.body;

//     const product = await prisma.product.findUnique({
//       where: { id: productId },
//     });

//     if (!product || product.stock <= 0) {
//       return res.status(400).json({ message: "Out of stock" });
//     }

//     const reservation = await prisma.$transaction(async (tx) => {
//       await tx.product.update({
//         where: { id: productId },
//         data: { stock: { decrement: 1 } },
//       });

//       return await tx.reservation.create({
//         data: {
//           userId,
//           productId,
//           status: "ACTIVE",
//           expiresAt: new Date(Date.now() + 5 * 60 * 1000),
//         },
//       });
//     });

//     return res.json(reservation);
//   } catch (err) {
//     return res.status(500).json({ error: err.message });
//   }
// };

// // GET
// exports.getReservations = async (req, res) => {
//   const data = await prisma.reservation.findMany({
//     include: { product: true, user: true },
//   });

//   res.json(data);
// };
const prisma = require("../../prisma/prisma");

// RESERVE
exports.reserve = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { productId } = req.body;

    const result = await prisma.$transaction(async (tx) => {
      const product = await tx.product.findUnique({
        where: { id: productId },
      });

      if (!product || product.stock <= 0) {
        throw new Error("Out of stock");
      }

      await tx.product.update({
        where: { id: productId },
        data: { stock: { decrement: 1 } },
      });

      const reservation = await tx.reservation.create({
        data: {
          userId,
          productId,
          status: "ACTIVE",
          expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        },
      });

      return reservation;
    });

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET ONE
exports.getReservationById = async (req, res) => {
  const { id } = req.params;

  const data = await prisma.reservation.findUnique({
    where: { id },
    include: { product: true },
  });

  res.json(data);
};

// GET ALL
exports.getReservations = async (req, res) => {
  const data = await prisma.reservation.findMany({
    include: { product: true, user: true },
  });

  res.json(data);
};

// CHECKOUT
exports.checkout = async (req, res) => {
  const { reservationId } = req.body;

  const reservation = await prisma.reservation.findUnique({
    where: { id: reservationId },
  });

  if (!reservation || reservation.status !== "ACTIVE") {
    return res.status(400).json({ message: "Invalid reservation" });
  }

  if (new Date() > reservation.expiresAt) {
    return res.status(400).json({ message: "Expired" });
  }

  await prisma.reservation.update({
    where: { id: reservationId },
    data: { status: "COMPLETED" },
  });

  res.json({ message: "BUY SUCCESS" });
};